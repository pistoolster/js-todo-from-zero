import { Todo, TodoInput, TodoUpdate, FilterOptions, SortOptions, TodoStats, User } from '@/types/todo'
import { todoApiService, userApiService } from '@/api/todoApi'

// 应用状态接口
export interface AppState {
  todos: Todo[]
  loading: boolean
  error: string | null
  filter: FilterOptions
  sort: SortOptions
  stats: TodoStats | null
  currentUser: User | null
  selectedTodos: number[]
}

// 状态管理器类
export class StateManager {
  private state: AppState = {
    todos: [],
    loading: false,
    error: null,
    filter: { status: 'all' },
    sort: { field: 'createdAt', direction: 'desc' },
    stats: null,
    currentUser: null,
    selectedTodos: []
  }

  private listeners: Array<(state: AppState) => void> = []

  // 获取当前状态
  getState(): AppState {
    return { ...this.state }
  }

  // 订阅状态变化
  subscribe(listener: (state: AppState) => void): () => void {
    this.listeners.push(listener)
    return () => {
      const index = this.listeners.indexOf(listener)
      if (index > -1) {
        this.listeners.splice(index, 1)
      }
    }
  }

  // 通知所有监听器
  private notify(): void {
    this.listeners.forEach(listener => listener(this.getState()))
  }

  // 设置加载状态
  setLoading(loading: boolean): void {
    this.state.loading = loading
    this.notify()
  }

  // 设置错误
  setError(error: string | null): void {
    this.state.error = error
    this.notify()
  }

  // 设置任务列表
  setTodos(todos: Todo[]): void {
    this.state.todos = todos
    this.notify()
  }

  // 设置过滤条件
  setFilter(filter: FilterOptions): void {
    this.state.filter = { ...this.state.filter, ...filter }
    this.notify()
  }

  // 设置排序条件
  setSort(sort: SortOptions): void {
    this.state.sort = sort
    this.notify()
  }

  // 设置统计信息
  setStats(stats: TodoStats): void {
    this.state.stats = stats
    this.notify()
  }

  // 设置当前用户
  setCurrentUser(user: User | null): void {
    this.state.currentUser = user
    this.notify()
  }

  // 设置选中的任务
  setSelectedTodos(ids: number[]): void {
    this.state.selectedTodos = ids
    this.notify()
  }

  // 添加选中的任务
  addSelectedTodo(id: number): void {
    if (!this.state.selectedTodos.includes(id)) {
      this.state.selectedTodos = [...this.state.selectedTodos, id]
      this.notify()
    }
  }

  // 移除选中的任务
  removeSelectedTodo(id: number): void {
    this.state.selectedTodos = this.state.selectedTodos.filter(todoId => todoId !== id)
    this.notify()
  }

  // 清空选中的任务
  clearSelectedTodos(): void {
    this.state.selectedTodos = []
    this.notify()
  }

  // 加载任务列表
  async loadTodos(): Promise<void> {
    this.setLoading(true)
    this.setError(null)

    try {
      const todos = await todoApiService.getTodos(this.state.filter, this.state.sort)
      this.setTodos(todos)
    } catch (error) {
      this.setError(error instanceof Error ? error.message : '加载任务失败')
    } finally {
      this.setLoading(false)
    }
  }

  // 添加任务
  async addTodo(todo: TodoInput): Promise<void> {
    this.setLoading(true)
    this.setError(null)

    try {
      const newTodo = await todoApiService.createTodo(todo)
      this.state.todos = [newTodo, ...this.state.todos]
      this.notify()
    } catch (error) {
      this.setError(error instanceof Error ? error.message : '添加任务失败')
    } finally {
      this.setLoading(false)
    }
  }

  // 更新任务
  async updateTodo(id: number, updates: TodoUpdate): Promise<void> {
    this.setLoading(true)
    this.setError(null)

    try {
      const updatedTodo = await todoApiService.updateTodo(id, updates)
      this.state.todos = this.state.todos.map(todo => 
        todo.id === id ? updatedTodo : todo
      )
      this.notify()
    } catch (error) {
      this.setError(error instanceof Error ? error.message : '更新任务失败')
    } finally {
      this.setLoading(false)
    }
  }

  // 删除任务
  async deleteTodo(id: number): Promise<void> {
    this.setLoading(true)
    this.setError(null)

    try {
      await todoApiService.deleteTodo(id)
      this.state.todos = this.state.todos.filter(todo => todo.id !== id)
      this.notify()
    } catch (error) {
      this.setError(error instanceof Error ? error.message : '删除任务失败')
    } finally {
      this.setLoading(false)
    }
  }

  // 切换任务状态
  async toggleTodo(id: number): Promise<void> {
    this.setLoading(true)
    this.setError(null)

    try {
      const updatedTodo = await todoApiService.toggleTodo(id)
      this.state.todos = this.state.todos.map(todo => 
        todo.id === id ? updatedTodo : todo
      )
      this.notify()
    } catch (error) {
      this.setError(error instanceof Error ? error.message : '切换任务状态失败')
    } finally {
      this.setLoading(false)
    }
  }

  // 批量更新任务
  async batchUpdateTodos(updates: TodoUpdate): Promise<void> {
    if (this.state.selectedTodos.length === 0) {
      this.setError('请先选择要更新的任务')
      return
    }

    this.setLoading(true)
    this.setError(null)

    try {
      const updatedTodos = await todoApiService.batchUpdateTodos(this.state.selectedTodos, updates)
      
      // 更新本地状态
      this.state.todos = this.state.todos.map(todo => {
        const updatedTodo = updatedTodos.find(ut => ut.id === todo.id)
        return updatedTodo || todo
      })
      
      this.clearSelectedTodos()
      this.notify()
    } catch (error) {
      this.setError(error instanceof Error ? error.message : '批量更新失败')
    } finally {
      this.setLoading(false)
    }
  }

  // 批量删除任务
  async batchDeleteTodos(): Promise<void> {
    if (this.state.selectedTodos.length === 0) {
      this.setError('请先选择要删除的任务')
      return
    }

    this.setLoading(true)
    this.setError(null)

    try {
      await todoApiService.batchDeleteTodos(this.state.selectedTodos)
      this.state.todos = this.state.todos.filter(todo => 
        !this.state.selectedTodos.includes(todo.id)
      )
      this.clearSelectedTodos()
      this.notify()
    } catch (error) {
      this.setError(error instanceof Error ? error.message : '批量删除失败')
    } finally {
      this.setLoading(false)
    }
  }

  // 加载统计信息
  async loadStats(): Promise<void> {
    try {
      const stats = await todoApiService.getTodoStats()
      this.setStats(stats)
    } catch (error) {
      console.error('加载统计信息失败:', error)
    }
  }

  // 加载当前用户信息
  async loadCurrentUser(): Promise<void> {
    try {
      const user = await userApiService.getCurrentUser()
      this.setCurrentUser(user)
    } catch (error) {
      console.error('加载用户信息失败:', error)
      this.setCurrentUser(null)
    }
  }

  // 搜索任务
  async searchTodos(query: string): Promise<void> {
    if (!query.trim()) {
      await this.loadTodos()
      return
    }

    this.setLoading(true)
    this.setError(null)

    try {
      const todos = await todoApiService.searchTodos(query)
      this.setTodos(todos)
    } catch (error) {
      this.setError(error instanceof Error ? error.message : '搜索失败')
    } finally {
      this.setLoading(false)
    }
  }

  // 获取过滤后的任务
  getFilteredTodos(): Todo[] {
    let filtered = this.state.todos

    // 按状态过滤
    if (this.state.filter.status && this.state.filter.status !== 'all') {
      filtered = filtered.filter(todo => 
        this.state.filter.status === 'done' ? todo.done : !todo.done
      )
    }

    // 按优先级过滤
    if (this.state.filter.priority && this.state.filter.priority !== 'all') {
      filtered = filtered.filter(todo => todo.priority === this.state.filter.priority)
    }

    // 按分类过滤
    if (this.state.filter.category && this.state.filter.category !== 'all') {
      filtered = filtered.filter(todo => todo.category === this.state.filter.category)
    }

    // 按关键词搜索
    if (this.state.filter.search) {
      const searchTerm = this.state.filter.search.toLowerCase()
      filtered = filtered.filter(todo => 
        todo.text.toLowerCase().includes(searchTerm) ||
        todo.tags?.some(tag => tag.toLowerCase().includes(searchTerm))
      )
    }

    return filtered
  }

  // 重置状态
  reset(): void {
    this.state = {
      todos: [],
      loading: false,
      error: null,
      filter: { status: 'all' },
      sort: { field: 'createdAt', direction: 'desc' },
      stats: null,
      currentUser: null,
      selectedTodos: []
    }
    this.notify()
  }
}

// 创建全局状态管理器实例
export const stateManager = new StateManager() 