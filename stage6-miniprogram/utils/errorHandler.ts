// utils/errorHandler.ts - 错误处理工具

import { ERROR_MESSAGES } from './constants'

// 错误类型定义
export interface AppError {
  code: string
  message: string
  details?: any
  timestamp: number
}

// 错误代码
export const ERROR_CODES = {
  NETWORK_ERROR: 'NETWORK_ERROR',
  AUTH_ERROR: 'AUTH_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  STORAGE_ERROR: 'STORAGE_ERROR',
  CLOUD_ERROR: 'CLOUD_ERROR',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR'
} as const

// 创建错误对象
export function createError(
  code: keyof typeof ERROR_CODES,
  message?: string,
  details?: any
): AppError {
  return {
    code: ERROR_CODES[code],
    message: message || ERROR_MESSAGES[code] || ERROR_MESSAGES.UNKNOWN_ERROR,
    details,
    timestamp: Date.now()
  }
}

// 处理网络错误
export function handleNetworkError(error: any): AppError {
  console.error('网络错误:', error)
  
  if (error.errMsg?.includes('timeout')) {
    return createError('NETWORK_ERROR', '请求超时，请检查网络连接')
  }
  
  if (error.errMsg?.includes('fail')) {
    return createError('NETWORK_ERROR', '网络请求失败，请重试')
  }
  
  return createError('NETWORK_ERROR', error.errMsg || ERROR_MESSAGES.NETWORK_ERROR)
}

// 处理云开发错误
export function handleCloudError(error: any): AppError {
  console.error('云开发错误:', error)
  
  if (error.errCode === -502) {
    return createError('AUTH_ERROR', '用户未授权，请重新登录')
  }
  
  if (error.errCode === -501) {
    return createError('CLOUD_ERROR', '云开发环境配置错误')
  }
  
  return createError('CLOUD_ERROR', error.errMsg || '云开发操作失败')
}

// 处理存储错误
export function handleStorageError(error: any): AppError {
  console.error('存储错误:', error)
  
  if (error.errMsg?.includes('quota')) {
    return createError('STORAGE_ERROR', ERROR_MESSAGES.STORAGE_FULL)
  }
  
  return createError('STORAGE_ERROR', '存储操作失败，请重试')
}

// 处理验证错误
export function handleValidationError(field: string, message: string): AppError {
  console.error('验证错误:', { field, message })
  return createError('VALIDATION_ERROR', `${field}: ${message}`)
}

// 显示错误提示
export function showError(error: AppError | string): void {
  const message = typeof error === 'string' ? error : error.message
  
  wx.showToast({
    title: message,
    icon: 'error',
    duration: 3000
  })
}

// 显示成功提示
export function showSuccess(message: string): void {
  wx.showToast({
    title: message,
    icon: 'success',
    duration: 2000
  })
}

// 显示加载提示
export function showLoading(title: string = '加载中...'): void {
  wx.showLoading({
    title,
    mask: true
  })
}

// 隐藏加载提示
export function hideLoading(): void {
  wx.hideLoading()
}

// 显示确认对话框
export function showConfirm(
  title: string,
  content: string,
  confirmText: string = '确定',
  cancelText: string = '取消'
): Promise<boolean> {
  return new Promise((resolve) => {
    wx.showModal({
      title,
      content,
      confirmText,
      cancelText,
      success: (res) => {
        resolve(res.confirm)
      },
      fail: () => {
        resolve(false)
      }
    })
  })
}

// 错误上报
export function reportError(error: AppError): void {
  // 这里可以集成错误上报服务，如Sentry等
  console.error('错误上报:', error)
  
  // 示例：上报到云开发
  if (wx.cloud) {
    wx.cloud.callFunction({
      name: 'reportError',
      data: {
        error: {
          code: error.code,
          message: error.message,
          timestamp: error.timestamp
        }
      }
    }).catch(console.error)
  }
}

// 全局错误处理
export function setupGlobalErrorHandler(): void {
  // 小程序错误
  wx.onError((error) => {
    const appError = createError('UNKNOWN_ERROR', error, { type: 'app_error' })
    reportError(appError)
  })
  
  // 未处理的Promise拒绝
  wx.onUnhandledRejection((event) => {
    const appError = createError('UNKNOWN_ERROR', event.reason, { type: 'unhandled_rejection' })
    reportError(appError)
  })
}

// 异步操作包装器
export function asyncWrapper<T extends any[], R>(
  fn: (...args: T) => Promise<R>
): (...args: T) => Promise<R> {
  return async (...args: T): Promise<R> => {
    try {
      return await fn(...args)
    } catch (error) {
      const appError = createError('UNKNOWN_ERROR', error.message, { 
        function: fn.name,
        args 
      })
      reportError(appError)
      throw appError
    }
  }
} 