// types/todo.ts - Todo相关类型定义

export interface Todo {
  _id?: string
  id: string
  text: string
  completed: boolean
  priority: 'low' | 'medium' | 'high'
  dueDate?: Date
  createTime: Date
  updateTime: Date
  synced?: boolean
  _openid?: string
}

export interface TodoInput {
  text: string
  priority?: 'low' | 'medium' | 'high'
  dueDate?: Date
}

export interface TodoUpdate {
  text?: string
  completed?: boolean
  priority?: 'low' | 'medium' | 'high'
  dueDate?: Date
}

export interface TodoFilter {
  status?: 'all' | 'active' | 'completed'
  priority?: 'all' | 'low' | 'medium' | 'high'
  search?: string
}

export interface TodoStats {
  total: number
  completed: number
  active: number
  completionRate: number
}

export interface UserInfo {
  nickName: string
  avatarUrl: string
  gender: number
  country: string
  province: string
  city: string
  language: string
}

export interface AppConfig {
  enableNotification: boolean
  enableSync: boolean
  theme: 'light' | 'dark'
  language: 'zh' | 'en'
} 