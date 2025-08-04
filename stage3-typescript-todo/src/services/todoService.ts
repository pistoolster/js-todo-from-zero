import { Todo, Priority, FilterOptions, SortOptions, TodoStats } from '@/types/todo'
import { LocalStorage } from '@/utils/storage'

// Todo服务类
export class TodoService {
  private todos: Todo[] = []

  constructor() {
    this.loadTodos()
  }

  /**
   * 添加新任务
   */
  addTodo(text: string, priority: Priority = Priority.MEDIUM, category?: string, dueDate?: string): Todo {
    const todo: Todo = {
      id: Date.now(),
      text: text.trim(),
      done: false,
      priority,
      category,
      dueDate,
      createdAt: new Date().toISOString(),
      tags: []
    }

    this.todos.unshift(todo)
    this.saveTodos()
    return todo
  }

  /**
   * 更新任务
   */
  updateTodo(id: number, updates: Partial<Todo>): Todo | null {
    const index = this.todos.findIndex(todo => todo.id === id)
    if (index === -1) return null

    this.todos[index] = {
      ...this.todos[index],
      ...updates,
      updatedAt: new Date().toISOString()
    }

    this.saveTodos()
    return this.todos[index]
  }

  /**
   * 删除任务
   */
  deleteTodo(id: number): boolean {
    const index = this.todos.findIndex(todo => todo.id === id)
    if (index === -1) return false

    this.todos.splice(index, 1)
    this.saveTodos()
    return true
  }

  /**
   * 切换任务状态
   */
  toggleTodo(id: number): Todo | null {
    const todo = this.todos.find(t => t.id === id)
    if (!todo) return null

    return this.updateTodo(id, { done: !todo.done })
  }

  /**
   * 获取所有任务
   */
  getAllTodos(): Todo[] {
    return [...this.todos]
  }

  /**
   * 根据条件过滤和排序任务
   */
  getFilteredTodos(filter: FilterOptions, sort: SortOptions): Todo[] {
    let filtered = this.todos

    // 按状态过滤
    if (filter.status && filter.status !== 'all') {
      filtered = filtered.filter(todo => 
        filter.status === 'done' ? todo.done : !todo.done
      )
    }

    // 按优先级过滤
    if (filter.priority && filter.priority !== 'all') {
      filtered = filtered.filter(todo => todo.priority === filter.priority)
    }

    // 按分类过滤
    if (filter.category && filter.category !== 'all') {
      filtered = filtered.filter(todo => todo.category === filter.category)
    }

    // 按关键词搜索
    if (filter.search) {
      const searchTerm = filter.search.toLowerCase()
      filtered = filtered.filter(todo => 
        todo.text.toLowerCase().includes(searchTerm) ||
        todo.tags?.some(tag => tag.toLowerCase().includes(searchTerm))
      )
    }

    // 排序
    filtered.sort((a, b) => {
      let aValue: any
      let bValue: any

      switch (sort.field) {
        case 'createdAt':
          aValue = new Date(a.createdAt).getTime()
          bValue = new Date(b.createdAt).getTime()
          break
        case 'updatedAt':
          aValue = a.updatedAt ? new Date(a.updatedAt).getTime() : 0
          bValue = b.updatedAt ? new Date(b.updatedAt).getTime() : 0
          break
        case 'dueDate':
          aValue = a.dueDate ? new Date(a.dueDate).getTime() : Infinity
          bValue = b.dueDate ? new Date(b.dueDate).getTime() : Infinity
          break
        case 'priority':
          const priorityOrder = { [Priority.HIGH]: 3, [Priority.MEDIUM]: 2, [Priority.LOW]: 1 }
          aValue = priorityOrder[a.priority]
          bValue = priorityOrder[b.priority]
          break
        case 'text':
          aValue = a.text.toLowerCase()
          bValue = b.text.toLowerCase()
          break
        default:
          return 0
      }

      if (sort.direction === 'asc') {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })

    return filtered
  }

  /**
   * 获取统计信息
   */
  getStats(): TodoStats {
    const total = this.todos.length
    const done = this.todos.filter(todo => todo.done).length
    const pending = total - done
    const completionRate = total > 0 ? Math.round((done / total) * 100) : 0

    // 按优先级统计
    const byPriority: Record<Priority, number> = {
      [Priority.HIGH]: this.todos.filter(t => t.priority === Priority.HIGH).length,
      [Priority.MEDIUM]: this.todos.filter(t => t.priority === Priority.MEDIUM).length,
      [Priority.LOW]: this.todos.filter(t => t.priority === Priority.LOW).length
    }

    // 按分类统计
    const byCategory: Record<string, number> = {}
    this.todos.forEach(todo => {
      if (todo.category) {
        byCategory[todo.category] = (byCategory[todo.category] || 0) + 1
      }
    })

    return {
      total,
      done,
      pending,
      completionRate,
      byPriority,
      byCategory
    }
  }

  /**
   * 获取所有分类
   */
  getCategories(): string[] {
    const categories = new Set<string>()
    this.todos.forEach(todo => {
      if (todo.category) {
        categories.add(todo.category)
      }
    })
    return Array.from(categories).sort()
  }

  /**
   * 获取所有标签
   */
  getTags(): string[] {
    const tags = new Set<string>()
    this.todos.forEach(todo => {
      todo.tags?.forEach(tag => tags.add(tag))
    })
    return Array.from(tags).sort()
  }

  /**
   * 添加标签到任务
   */
  addTagToTodo(id: number, tag: string): Todo | null {
    const todo = this.todos.find(t => t.id === id)
    if (!todo) return null

    const tags = todo.tags || []
    if (!tags.includes(tag)) {
      tags.push(tag)
      return this.updateTodo(id, { tags })
    }

    return todo
  }

  /**
   * 从任务移除标签
   */
  removeTagFromTodo(id: number, tag: string): Todo | null {
    const todo = this.todos.find(t => t.id === id)
    if (!todo || !todo.tags) return todo || null

    const tags = todo.tags.filter(t => t !== tag)
    return this.updateTodo(id, { tags })
  }

  /**
   * 检查任务是否过期
   */
  isTodoOverdue(todo: Todo): boolean {
    if (!todo.dueDate || todo.done) return false
    return new Date(todo.dueDate) < new Date()
  }

  /**
   * 获取即将到期的任务
   */
  getUpcomingTodos(days: number = 7): Todo[] {
    const now = new Date()
    const future = new Date(now.getTime() + days * 24 * 60 * 60 * 1000)

    return this.todos.filter(todo => {
      if (!todo.dueDate || todo.done) return false
      const dueDate = new Date(todo.dueDate)
      return dueDate >= now && dueDate <= future
    })
  }

  /**
   * 批量操作
   */
  batchUpdate(ids: number[], updates: Partial<Todo>): number {
    let updatedCount = 0
    ids.forEach(id => {
      if (this.updateTodo(id, updates)) {
        updatedCount++
      }
    })
    return updatedCount
  }

  /**
   * 批量删除
   */
  batchDelete(ids: number[]): number {
    let deletedCount = 0
    ids.forEach(id => {
      if (this.deleteTodo(id)) {
        deletedCount++
      }
    })
    return deletedCount
  }

  /**
   * 导出数据
   */
  exportData(): string {
    return JSON.stringify(this.todos, null, 2)
  }

  /**
   * 导入数据
   */
  importData(data: string): boolean {
    try {
      const importedTodos = JSON.parse(data) as Todo[]
      if (Array.isArray(importedTodos)) {
        this.todos = importedTodos
        this.saveTodos()
        return true
      }
      return false
    } catch {
      return false
    }
  }

  /**
   * 清空所有任务
   */
  clearAll(): void {
    this.todos = []
    this.saveTodos()
  }

  private loadTodos(): void {
    this.todos = LocalStorage.loadTodos()
  }

  private saveTodos(): void {
    LocalStorage.saveTodos(this.todos)
  }
} 