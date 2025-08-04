import { format, isAfter, isBefore, addDays } from 'date-fns'
import { zhCN } from 'date-fns/locale'

/**
 * 格式化日期
 * @param date 日期
 * @param formatStr 格式字符串
 * @returns 格式化后的日期字符串
 */
export function formatDate(date: Date | string, formatStr: string = 'yyyy-MM-dd HH:mm'): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return format(dateObj, formatStr, { locale: zhCN })
}

/**
 * 获取相对时间描述
 * @param date 日期
 * @returns 相对时间字符串
 */
export function getRelativeTime(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  const now = new Date()
  const diffInMs = now.getTime() - dateObj.getTime()
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60))
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60))
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24))

  if (diffInMinutes < 1) {
    return '刚刚'
  } else if (diffInMinutes < 60) {
    return `${diffInMinutes}分钟前`
  } else if (diffInHours < 24) {
    return `${diffInHours}小时前`
  } else if (diffInDays < 7) {
    return `${diffInDays}天前`
  } else {
    return formatDate(dateObj, 'MM-dd')
  }
}

/**
 * 检查任务是否过期
 * @param dueDate 截止日期
 * @returns 是否过期
 */
export function isOverdue(dueDate: Date | string): boolean {
  const dateObj = typeof dueDate === 'string' ? new Date(dueDate) : dueDate
  return isBefore(dateObj, new Date())
}

/**
 * 检查任务是否即将到期（3天内）
 * @param dueDate 截止日期
 * @returns 是否即将到期
 */
export function isDueSoon(dueDate: Date | string): boolean {
  const dateObj = typeof dueDate === 'string' ? new Date(dueDate) : dueDate
  const threeDaysFromNow = addDays(new Date(), 3)
  return isAfter(dateObj, new Date()) && isBefore(dateObj, threeDaysFromNow)
}

/**
 * 转义HTML字符
 * @param text 原始文本
 * @returns 转义后的文本
 */
export function escapeHtml(text: string): string {
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML
}

/**
 * 防抖函数
 * @param func 要防抖的函数
 * @param delay 延迟时间
 * @returns 防抖后的函数
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: number | null = null
  
  return (...args: Parameters<T>) => {
    if (timeoutId) {
      clearTimeout(timeoutId)
    }
    
    timeoutId = window.setTimeout(() => {
      func(...args)
    }, delay)
  }
}

/**
 * 节流函数
 * @param func 要节流的函数
 * @param delay 延迟时间
 * @returns 节流后的函数
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let lastCall = 0
  
  return (...args: Parameters<T>) => {
    const now = Date.now()
    
    if (now - lastCall >= delay) {
      lastCall = now
      func(...args)
    }
  }
}

/**
 * 生成唯一ID
 * @returns 唯一ID字符串
 */
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

/**
 * 深拷贝对象
 * @param obj 要拷贝的对象
 * @returns 拷贝后的对象
 */
export function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') {
    return obj
  }
  
  if (obj instanceof Date) {
    return new Date(obj.getTime()) as unknown as T
  }
  
  if (obj instanceof Array) {
    return obj.map(item => deepClone(item)) as unknown as T
  }
  
  if (typeof obj === 'object') {
    const clonedObj = {} as T
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        clonedObj[key] = deepClone(obj[key])
      }
    }
    return clonedObj
  }
  
  return obj
}

/**
 * 本地存储工具
 */
export const storage = {
  /**
   * 设置存储项
   * @param key 键
   * @param value 值
   */
  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('存储数据失败:', error)
    }
  },

  /**
   * 获取存储项
   * @param key 键
   * @param defaultValue 默认值
   * @returns 存储的值或默认值
   */
  get<T>(key: string, defaultValue: T): T {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    } catch (error) {
      console.error('读取数据失败:', error)
      return defaultValue
    }
  },

  /**
   * 删除存储项
   * @param key 键
   */
  remove(key: string): void {
    try {
      localStorage.removeItem(key)
    } catch (error) {
      console.error('删除数据失败:', error)
    }
  },

  /**
   * 清空所有存储
   */
  clear(): void {
    try {
      localStorage.clear()
    } catch (error) {
      console.error('清空数据失败:', error)
    }
  }
}

/**
 * 显示消息提示
 * @param message 消息内容
 * @param type 消息类型
 * @param duration 显示时长
 */
export function showMessage(
  message: string,
  type: 'success' | 'error' | 'info' | 'warning' = 'info',
  duration: number = 3000
): void {
  // 移除现有的消息
  const existingMessages = document.querySelectorAll('.message')
  existingMessages.forEach(msg => msg.remove())

  // 创建新消息
  const messageElement = document.createElement('div')
  messageElement.className = `message ${type}`
  messageElement.textContent = message
  
  document.body.appendChild(messageElement)

  // 自动移除
  setTimeout(() => {
    if (messageElement.parentNode) {
      messageElement.remove()
    }
  }, duration)
}

/**
 * 确认对话框
 * @param message 确认消息
 * @param title 标题
 * @returns Promise<boolean>
 */
export function confirm(message: string, title: string = '确认'): Promise<boolean> {
  return new Promise((resolve) => {
    const overlay = document.createElement('div')
    overlay.className = 'confirm-overlay'
    overlay.innerHTML = `
      <div class="confirm-dialog">
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(message)}</p>
        <div class="confirm-actions">
          <button class="btn btn-secondary" data-action="cancel">取消</button>
          <button class="btn btn-primary" data-action="confirm">确认</button>
        </div>
      </div>
    `
    
    document.body.appendChild(overlay)
    
    const handleAction = (action: string) => {
      overlay.remove()
      resolve(action === 'confirm')
    }
    
    overlay.addEventListener('click', (e) => {
      const target = e.target as HTMLElement
      if (target.classList.contains('confirm-overlay')) {
        handleAction('cancel')
      } else if (target.dataset.action) {
        handleAction(target.dataset.action)
      }
    })
  })
}

/**
 * 下载文件
 * @param data 文件数据
 * @param filename 文件名
 * @param type 文件类型
 */
export function downloadFile(data: string | Blob, filename: string, type: string = 'text/plain'): void {
  const blob = typeof data === 'string' ? new Blob([data], { type }) : data
  const url = URL.createObjectURL(blob)
  
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  
  URL.revokeObjectURL(url)
}

/**
 * 读取文件内容
 * @param file 文件对象
 * @returns Promise<string>
 */
export function readFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    
    reader.onload = (e) => {
      resolve(e.target?.result as string)
    }
    
    reader.onerror = () => {
      reject(new Error('读取文件失败'))
    }
    
    reader.readAsText(file)
  })
}

/**
 * 验证邮箱格式
 * @param email 邮箱地址
 * @returns 是否有效
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * 验证URL格式
 * @param url URL地址
 * @returns 是否有效
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

/**
 * 格式化文件大小
 * @param bytes 字节数
 * @returns 格式化后的文件大小
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B'
  
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
} 