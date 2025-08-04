import apiClient, { fetchWithRetry, fetchWithCache } from './client'
import { 
  Todo, 
  TodoInput, 
  TodoUpdate, 
  FilterOptions, 
  SortOptions, 
  TodoStats,
  PaginationParams,
  PaginatedResponse,
  Category,
  User
} from '@/types/todo'

// Todo API服务类
export class TodoApiService {
  private readonly baseUrl = '/todos'

  // 获取所有任务
  async getTodos(
    filter?: FilterOptions,
    sort?: SortOptions,
    pagination?: PaginationParams
  ): Promise<Todo[]> {
    const params = new URLSearchParams()
    
    if (filter) {
      Object.entries(filter).forEach(([key, value]) => {
        if (value && value !== 'all') {
          params.append(key, value.toString())
        }
      })
    }
    
    if (sort) {
      params.append('sort', `${sort.field}-${sort.direction}`)
    }
    
    if (pagination) {
      params.append('page', pagination.page.toString())
      params.append('limit', pagination.limit.toString())
    }

    const url = `${this.baseUrl}?${params.toString()}`
    
    return fetchWithCache(
      `todos-${url}`,
      () => apiClient.get(url),
      2 * 60 * 1000 // 2分钟缓存
    )
  }

  // 获取分页任务
  async getTodosPaginated(
    filter?: FilterOptions,
    sort?: SortOptions,
    pagination: PaginationParams = { page: 1, limit: 10 }
  ): Promise<PaginatedResponse<Todo>> {
    return this.getTodos(filter, sort, pagination) as Promise<PaginatedResponse<Todo>>
  }

  // 获取单个任务
  async getTodo(id: number): Promise<Todo> {
    return fetchWithCache(
      `todo-${id}`,
      () => apiClient.get(`${this.baseUrl}/${id}`),
      5 * 60 * 1000 // 5分钟缓存
    )
  }

  // 创建任务
  async createTodo(todo: TodoInput): Promise<Todo> {
    const newTodo = await apiClient.post(this.baseUrl, todo)
    
    // 清除相关缓存
    this.clearCache()
    
    return newTodo
  }

  // 更新任务
  async updateTodo(id: number, updates: TodoUpdate): Promise<Todo> {
    const updatedTodo = await apiClient.put(`${this.baseUrl}/${id}`, updates)
    
    // 清除相关缓存
    this.clearCache()
    cacheManager.delete(`todo-${id}`)
    
    return updatedTodo
  }

  // 删除任务
  async deleteTodo(id: number): Promise<void> {
    await apiClient.delete(`${this.baseUrl}/${id}`)
    
    // 清除相关缓存
    this.clearCache()
    cacheManager.delete(`todo-${id}`)
  }

  // 切换任务状态
  async toggleTodo(id: number): Promise<Todo> {
    const todo = await this.getTodo(id)
    return this.updateTodo(id, { done: !todo.done })
  }

  // 批量更新任务
  async batchUpdateTodos(ids: number[], updates: TodoUpdate): Promise<Todo[]> {
    const promises = ids.map(id => this.updateTodo(id, updates))
    return Promise.all(promises)
  }

  // 批量删除任务
  async batchDeleteTodos(ids: number[]): Promise<void> {
    await apiClient.delete(`${this.baseUrl}/batch`, { data: { ids } })
    this.clearCache()
  }

  // 获取任务统计
  async getTodoStats(): Promise<TodoStats> {
    return fetchWithCache(
      'todo-stats',
      () => apiClient.get(`${this.baseUrl}/stats`),
      1 * 60 * 1000 // 1分钟缓存
    )
  }

  // 获取即将到期的任务
  async getUpcomingTodos(days: number = 7): Promise<Todo[]> {
    return apiClient.get(`${this.baseUrl}/upcoming?days=${days}`)
  }

  // 获取过期的任务
  async getOverdueTodos(): Promise<Todo[]> {
    return apiClient.get(`${this.baseUrl}/overdue`)
  }

  // 搜索任务
  async searchTodos(query: string): Promise<Todo[]> {
    return apiClient.get(`${this.baseUrl}/search?q=${encodeURIComponent(query)}`)
  }

  // 导出任务数据
  async exportTodos(format: 'json' | 'csv' = 'json'): Promise<string> {
    const response = await apiClient.get(`${this.baseUrl}/export?format=${format}`, {
      responseType: 'blob'
    })
    
    // 创建下载链接
    const url = window.URL.createObjectURL(new Blob([response]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', `todos-${new Date().toISOString().split('T')[0]}.${format}`)
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.URL.revokeObjectURL(url)
    
    return '导出成功'
  }

  // 导入任务数据
  async importTodos(file: File): Promise<{ success: number; failed: number }> {
    const formData = new FormData()
    formData.append('file', file)
    
    const result = await apiClient.post(`${this.baseUrl}/import`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    
    this.clearCache()
    return result
  }

  // 清除缓存
  private clearCache(): void {
    const keys = Array.from(cacheManager['cache'].keys())
    keys.forEach(key => {
      if (key.startsWith('todos-') || key.startsWith('todo-')) {
        cacheManager.delete(key)
      }
    })
  }
}

// 分类API服务
export class CategoryApiService {
  private readonly baseUrl = '/categories'

  // 获取所有分类
  async getCategories(): Promise<Category[]> {
    return fetchWithCache(
      'categories',
      () => apiClient.get(this.baseUrl),
      10 * 60 * 1000 // 10分钟缓存
    )
  }

  // 创建分类
  async createCategory(category: Omit<Category, 'id'>): Promise<Category> {
    const newCategory = await apiClient.post(this.baseUrl, category)
    cacheManager.delete('categories')
    return newCategory
  }

  // 更新分类
  async updateCategory(id: number, updates: Partial<Category>): Promise<Category> {
    const updatedCategory = await apiClient.put(`${this.baseUrl}/${id}`, updates)
    cacheManager.delete('categories')
    return updatedCategory
  }

  // 删除分类
  async deleteCategory(id: number): Promise<void> {
    await apiClient.delete(`${this.baseUrl}/${id}`)
    cacheManager.delete('categories')
  }
}

// 用户API服务
export class UserApiService {
  private readonly baseUrl = '/users'

  // 获取当前用户信息
  async getCurrentUser(): Promise<User> {
    return fetchWithCache(
      'current-user',
      () => apiClient.get(`${this.baseUrl}/me`),
      30 * 60 * 1000 // 30分钟缓存
    )
  }

  // 更新用户信息
  async updateUser(updates: Partial<User>): Promise<User> {
    const updatedUser = await apiClient.put(`${this.baseUrl}/me`, updates)
    cacheManager.delete('current-user')
    return updatedUser
  }

  // 获取用户头像
  async uploadAvatar(file: File): Promise<{ avatar: string }> {
    const formData = new FormData()
    formData.append('avatar', file)
    
    const result = await apiClient.post(`${this.baseUrl}/avatar`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    
    cacheManager.delete('current-user')
    return result
  }
}

// 创建服务实例
export const todoApiService = new TodoApiService()
export const categoryApiService = new CategoryApiService()
export const userApiService = new UserApiService()

// 导入缓存管理器
import { cacheManager } from './client' 