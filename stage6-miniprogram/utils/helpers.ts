// utils/helpers.ts - 工具函数

import { Todo, TodoStats } from '../types/todo'

// 格式化日期
export function formatDate(date: Date | string): string {
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

// 格式化时间
export function formatTime(date: Date | string): string {
  const d = new Date(date)
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')
  return `${hours}:${minutes}`
}

// 格式化日期时间
export function formatDateTime(date: Date | string): string {
  return `${formatDate(date)} ${formatTime(date)}`
}

// 计算任务统计信息
export function calculateStats(todos: Todo[]): TodoStats {
  const total = todos.length
  const completed = todos.filter(todo => todo.completed).length
  const active = total - completed
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0

  return {
    total,
    completed,
    active,
    completionRate
  }
}

// 过滤任务
export function filterTodos(todos: Todo[], filter: {
  status?: 'all' | 'active' | 'completed'
  priority?: 'all' | 'low' | 'medium' | 'high'
  search?: string
}): Todo[] {
  let filtered = [...todos]

  // 状态过滤
  if (filter.status && filter.status !== 'all') {
    filtered = filtered.filter(todo => 
      filter.status === 'completed' ? todo.completed : !todo.completed
    )
  }

  // 优先级过滤
  if (filter.priority && filter.priority !== 'all') {
    filtered = filtered.filter(todo => todo.priority === filter.priority)
  }

  // 搜索过滤
  if (filter.search) {
    const searchText = filter.search.toLowerCase()
    filtered = filtered.filter(todo => 
      todo.text.toLowerCase().includes(searchText)
    )
  }

  return filtered
}

// 排序任务
export function sortTodos(todos: Todo[], sortBy: 'createTime' | 'updateTime' | 'priority' = 'createTime', order: 'asc' | 'desc' = 'desc'): Todo[] {
  return [...todos].sort((a, b) => {
    let comparison = 0

    switch (sortBy) {
      case 'createTime':
        comparison = new Date(a.createTime).getTime() - new Date(b.createTime).getTime()
        break
      case 'updateTime':
        comparison = new Date(a.updateTime).getTime() - new Date(b.updateTime).getTime()
        break
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 }
        comparison = priorityOrder[a.priority] - priorityOrder[b.priority]
        break
    }

    return order === 'asc' ? comparison : -comparison
  })
}

// 生成唯一ID
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

// 检查任务是否过期
export function isOverdue(todo: Todo): boolean {
  if (!todo.dueDate) return false
  return new Date(todo.dueDate) < new Date() && !todo.completed
}

// 获取优先级颜色
export function getPriorityColor(priority: 'low' | 'medium' | 'high'): string {
  switch (priority) {
    case 'high':
      return '#ff4757'
    case 'medium':
      return '#ff9500'
    case 'low':
      return '#007aff'
    default:
      return '#999'
  }
}

// 获取优先级文本
export function getPriorityText(priority: 'low' | 'medium' | 'high'): string {
  switch (priority) {
    case 'high':
      return '高'
    case 'medium':
      return '中'
    case 'low':
      return '低'
    default:
      return '未知'
  }
}

// 防抖函数
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

// 节流函数
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean = false
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

// 深拷贝
export function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') return obj
  if (obj instanceof Date) return new Date(obj.getTime()) as any
  if (obj instanceof Array) return obj.map(item => deepClone(item)) as any
  if (typeof obj === 'object') {
    const clonedObj = {} as any
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        clonedObj[key] = deepClone(obj[key])
      }
    }
    return clonedObj
  }
  return obj
}

// 验证邮箱
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// 验证手机号
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^1[3-9]\d{9}$/
  return phoneRegex.test(phone)
}

// 格式化文件大小
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B'
  
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

// 获取相对时间
export function getRelativeTime(date: Date | string): string {
  const now = new Date()
  const target = new Date(date)
  const diff = now.getTime() - target.getTime()
  
  const minute = 60 * 1000
  const hour = 60 * minute
  const day = 24 * hour
  const week = 7 * day
  const month = 30 * day
  const year = 365 * day
  
  if (diff < minute) {
    return '刚刚'
  } else if (diff < hour) {
    return Math.floor(diff / minute) + '分钟前'
  } else if (diff < day) {
    return Math.floor(diff / hour) + '小时前'
  } else if (diff < week) {
    return Math.floor(diff / day) + '天前'
  } else if (diff < month) {
    return Math.floor(diff / week) + '周前'
  } else if (diff < year) {
    return Math.floor(diff / month) + '个月前'
  } else {
    return Math.floor(diff / year) + '年前'
  }
} 