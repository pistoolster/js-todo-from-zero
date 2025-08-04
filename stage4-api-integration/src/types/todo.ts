// 任务优先级枚举
export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high'
}

// 任务状态枚举
export enum TodoStatus {
  PENDING = 'pending',
  DONE = 'done'
}

// 任务接口
export interface Todo {
  id: number
  text: string
  done: boolean
  priority: Priority
  category?: string
  createdAt: string
  updatedAt?: string
  dueDate?: string
  tags?: string[]
  userId: number
}

// 创建任务的输入接口
export interface TodoInput {
  text: string
  priority?: Priority
  category?: string
  dueDate?: string
  tags?: string[]
}

// 更新任务的接口
export interface TodoUpdate {
  text?: string
  done?: boolean
  priority?: Priority
  category?: string
  dueDate?: string
  tags?: string[]
}

// 过滤条件接口
export interface FilterOptions {
  status?: TodoStatus | 'all'
  priority?: Priority | 'all'
  category?: string | 'all'
  search?: string
  userId?: number
}

// 排序选项接口
export interface SortOptions {
  field: 'createdAt' | 'updatedAt' | 'dueDate' | 'priority' | 'text'
  direction: 'asc' | 'desc'
}

// 统计信息接口
export interface TodoStats {
  total: number
  done: number
  pending: number
  completionRate: number
  byPriority: Record<Priority, number>
  byCategory: Record<string, number>
}

// 用户接口
export interface User {
  id: number
  name: string
  email: string
  avatar?: string
}

// 带用户信息的任务接口
export interface TodoWithUser extends Todo {
  user: User
}

// 分类接口
export interface Category {
  id: number
  name: string
  color: string
}

// API响应接口
export interface ApiResponse<T> {
  data: T
  message: string
  success: boolean
}

// 分页接口
export interface PaginationParams {
  page: number
  limit: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// 错误接口
export interface ApiError {
  message: string
  status: number
  code?: string
  details?: any
} 