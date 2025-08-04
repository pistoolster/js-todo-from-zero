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
  createdAt: string
  updatedAt?: string
  dueDate?: string
  tags?: string[]
  category?: string
}

// 过滤条件接口
export interface FilterOptions {
  status?: TodoStatus | 'all'
  priority?: Priority | 'all'
  category?: string | 'all'
  search?: string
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



// 应用状态接口
export interface AppState {
  todos: Todo[]
  filter: FilterOptions
  sort: SortOptions
  stats: TodoStats
} 