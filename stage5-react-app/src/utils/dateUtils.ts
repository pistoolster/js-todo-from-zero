import { format, isToday, isTomorrow, isYesterday, isPast, parseISO } from 'date-fns'
import { zhCN } from 'date-fns/locale'

export const dateUtils = {
  // 格式化日期
  formatDate: (date: string | Date, formatStr: string = 'yyyy-MM-dd'): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date
    return format(dateObj, formatStr, { locale: zhCN })
  },

  // 格式化时间
  formatTime: (date: string | Date): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date
    return format(dateObj, 'HH:mm', { locale: zhCN })
  },

  // 格式化日期时间
  formatDateTime: (date: string | Date): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date
    return format(dateObj, 'yyyy-MM-dd HH:mm', { locale: zhCN })
  },

  // 获取相对时间描述
  getRelativeTime: (date: string | Date): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date
    
    if (isToday(dateObj)) {
      return '今天'
    }
    if (isTomorrow(dateObj)) {
      return '明天'
    }
    if (isYesterday(dateObj)) {
      return '昨天'
    }
    if (isPast(dateObj)) {
      return '已过期'
    }
    
    return format(dateObj, 'MM月dd日', { locale: zhCN })
  },

  // 检查是否过期
  isOverdue: (date: string | Date): boolean => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date
    return isPast(dateObj) && !isToday(dateObj)
  },

  // 获取剩余天数
  getDaysRemaining: (date: string | Date): number => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date
    const now = new Date()
    const diffTime = dateObj.getTime() - now.getTime()
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  },

  // 创建ISO日期字符串
  createISODate: (date: Date): string => {
    return date.toISOString().split('T')[0]
  },
} 