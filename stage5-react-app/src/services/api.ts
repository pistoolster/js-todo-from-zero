import axios from 'axios'
import type { Todo, TodoInput, TodoUpdate, TodoFilters, TodoSort, TodoStats } from '@/types/todo'

// 创建axios实例
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    // 添加认证token（如果有的话）
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    // 统一错误处理
    if (error.response?.status === 401) {
      // 处理未授权错误
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Todo API
export const todoApi = {
  // 获取所有任务
  getTodos: async (filters?: TodoFilters, sort?: TodoSort): Promise<Todo[]> => {
    const params = new URLSearchParams()
    
    if (filters?.search) params.append('search', filters.search)
    if (filters?.completed !== undefined) params.append('completed', filters.completed.toString())
    if (filters?.priority) params.append('priority', filters.priority)
    if (filters?.tags) params.append('tags', filters.tags.join(','))
    if (filters?.dueDate?.from) params.append('dueDateFrom', filters.dueDate.from)
    if (filters?.dueDate?.to) params.append('dueDateTo', filters.dueDate.to)
    
    if (sort) {
      params.append('sortBy', sort.field)
      params.append('sortOrder', sort.direction)
    }
    
    return api.get(`/todos?${params.toString()}`)
  },

  // 获取单个任务
  getTodo: async (id: number): Promise<Todo> => {
    return api.get(`/todos/${id}`)
  },

  // 创建任务
  createTodo: async (todo: TodoInput): Promise<Todo> => {
    return api.post('/todos', todo)
  },

  // 更新任务
  updateTodo: async (id: number, updates: TodoUpdate): Promise<Todo> => {
    return api.put(`/todos/${id}`, updates)
  },

  // 删除任务
  deleteTodo: async (id: number): Promise<void> => {
    return api.delete(`/todos/${id}`)
  },

  // 批量删除任务
  deleteTodos: async (ids: number[]): Promise<void> => {
    return api.delete('/todos', { data: { ids } })
  },

  // 批量更新任务
  updateTodos: async (ids: number[], updates: TodoUpdate): Promise<Todo[]> => {
    return api.patch('/todos', { ids, updates })
  },

  // 获取统计信息
  getStats: async (): Promise<TodoStats> => {
    return api.get('/todos/stats')
  },

  // 导出任务
  exportTodos: async (format: 'json' | 'csv' = 'json'): Promise<Blob> => {
    const response = await api.get(`/todos/export?format=${format}`, {
      responseType: 'blob',
    })
    return response
  },

  // 导入任务
  importTodos: async (file: File): Promise<Todo[]> => {
    const formData = new FormData()
    formData.append('file', file)
    
    return api.post('/todos/import', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  },
}

// 错误处理
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

// 工具函数
export const apiUtils = {
  // 处理API错误
  handleError: (error: any): ApiError => {
    if (error.response) {
      return new ApiError(
        error.response.data?.message || error.response.statusText,
        error.response.status,
        error.response.data?.code
      )
    }
    return new ApiError(error.message || '网络错误', 0)
  },

  // 重试函数
  retry: async <T>(
    fn: () => Promise<T>,
    retries = 3,
    delay = 1000
  ): Promise<T> => {
    try {
      return await fn()
    } catch (error) {
      if (retries > 0) {
        await new Promise(resolve => setTimeout(resolve, delay))
        return apiUtils.retry(fn, retries - 1, delay * 2)
      }
      throw error
    }
  },
} 