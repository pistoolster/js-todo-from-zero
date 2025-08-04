import { Todo } from '@/types/todo'

// 存储键名常量
const STORAGE_KEYS = {
  TODOS: 'typescript-todos',
  SETTINGS: 'typescript-todo-settings'
} as const

// 存储设置接口
export interface StorageSettings {
  theme: 'light' | 'dark'
  language: 'zh-CN' | 'en-US'
  autoSave: boolean
}

// 本地存储工具类
export class LocalStorage {
  /**
   * 保存任务列表到本地存储
   */
  static saveTodos(todos: Todo[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.TODOS, JSON.stringify(todos))
    } catch (error) {
      console.error('保存任务失败:', error)
      throw new Error('存储空间不足或存储被禁用')
    }
  }

  /**
   * 从本地存储加载任务列表
   */
  static loadTodos(): Todo[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TODOS)
      if (saved) {
        return JSON.parse(saved) as Todo[]
      }
      return []
    } catch (error) {
      console.error('加载任务失败:', error)
      return []
    }
  }

  /**
   * 保存应用设置
   */
  static saveSettings(settings: StorageSettings): void {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings))
    } catch (error) {
      console.error('保存设置失败:', error)
    }
  }

  /**
   * 加载应用设置
   */
  static loadSettings(): StorageSettings {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS)
      if (saved) {
        return JSON.parse(saved) as StorageSettings
      }
    } catch (error) {
      console.error('加载设置失败:', error)
    }
    
    // 返回默认设置
    return {
      theme: 'light',
      language: 'zh-CN',
      autoSave: true
    }
  }

  /**
   * 清空所有数据
   */
  static clearAll(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.TODOS)
      localStorage.removeItem(STORAGE_KEYS.SETTINGS)
    } catch (error) {
      console.error('清空数据失败:', error)
    }
  }

  /**
   * 检查存储空间
   */
  static checkStorage(): boolean {
    try {
      const testKey = 'storage-test'
      const testValue = 'test'
      localStorage.setItem(testKey, testValue)
      localStorage.removeItem(testKey)
      return true
    } catch {
      return false
    }
  }

  /**
   * 获取存储使用情况
   */
  static getStorageUsage(): { used: number; total: number } {
    try {
      let used = 0
      for (const key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
          used += localStorage[key].length + key.length
        }
      }
      
      // 估算总容量（通常为5-10MB）
      const total = 5 * 1024 * 1024 // 5MB
      
      return { used, total }
    } catch {
      return { used: 0, total: 0 }
    }
  }
} 