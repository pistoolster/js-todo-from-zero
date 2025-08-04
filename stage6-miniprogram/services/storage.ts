// services/storage.ts - 存储服务类

import { Todo } from '../types/todo'

class StorageService {
  private readonly TODO_KEY = 'todos'
  private readonly USER_KEY = 'userInfo'
  private readonly CONFIG_KEY = 'appConfig'

  // 保存任务到本地
  saveTodos(todos: Todo[]): void {
    try {
      wx.setStorageSync(this.TODO_KEY, todos)
    } catch (error) {
      console.error('保存到本地失败:', error)
    }
  }

  // 从本地获取任务
  getTodos(): Todo[] {
    try {
      return wx.getStorageSync(this.TODO_KEY) || []
    } catch (error) {
      console.error('从本地获取失败:', error)
      return []
    }
  }

  // 保存用户信息
  saveUserInfo(userInfo: any): void {
    try {
      wx.setStorageSync(this.USER_KEY, userInfo)
    } catch (error) {
      console.error('保存用户信息失败:', error)
    }
  }

  // 获取用户信息
  getUserInfo(): any {
    try {
      return wx.getStorageSync(this.USER_KEY)
    } catch (error) {
      console.error('获取用户信息失败:', error)
      return null
    }
  }

  // 保存应用配置
  saveConfig(config: any): void {
    try {
      wx.setStorageSync(this.CONFIG_KEY, config)
    } catch (error) {
      console.error('保存配置失败:', error)
    }
  }

  // 获取应用配置
  getConfig(): any {
    try {
      return wx.getStorageSync(this.CONFIG_KEY) || this.getDefaultConfig()
    } catch (error) {
      console.error('获取配置失败:', error)
      return this.getDefaultConfig()
    }
  }

  // 获取默认配置
  private getDefaultConfig() {
    return {
      enableNotification: true,
      enableSync: true,
      theme: 'light',
      language: 'zh'
    }
  }

  // 清除所有数据
  clearAll(): void {
    try {
      wx.clearStorageSync()
      console.log('清除所有数据成功')
    } catch (error) {
      console.error('清除数据失败:', error)
    }
  }

  // 获取存储信息
  getStorageInfo(): WechatMiniprogram.GetStorageInfoSuccessCallbackResult {
    try {
      return wx.getStorageInfoSync()
    } catch (error) {
      console.error('获取存储信息失败:', error)
      return {
        keys: [],
        currentSize: 0,
        limitSize: 0
      }
    }
  }

  // 检查存储空间
  checkStorageSpace(): { isEnough: boolean; used: number; limit: number } {
    try {
      const info = this.getStorageInfo()
      const isEnough = info.currentSize < info.limitSize * 0.8 // 使用80%作为警告阈值
      
      return {
        isEnough,
        used: info.currentSize,
        limit: info.limitSize
      }
    } catch (error) {
      console.error('检查存储空间失败:', error)
      return { isEnough: true, used: 0, limit: 0 }
    }
  }
}

export const storageService = new StorageService() 