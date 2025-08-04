import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import type { Todo, TodoInput, TodoUpdate, TodoFilters, TodoSort, TodoStats } from '@/types/todo'
import { todoApi } from '@/services/api'

interface TodoState {
  // 状态
  todos: Todo[]
  stats: TodoStats | null
  loading: boolean
  error: string | null
  filters: TodoFilters
  sort: TodoSort
  selectedTodos: number[]

  // 操作
  setTodos: (todos: Todo[]) => void
  setStats: (stats: TodoStats) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  setFilters: (filters: TodoFilters) => void
  setSort: (sort: TodoSort) => void
  setSelectedTodos: (ids: number[]) => void

  // API操作
  fetchTodos: () => Promise<void>
  fetchStats: () => Promise<void>
  createTodo: (todo: TodoInput) => Promise<void>
  updateTodo: (id: number, updates: TodoUpdate) => Promise<void>
  deleteTodo: (id: number) => Promise<void>
  deleteTodos: (ids: number[]) => Promise<void>
  updateTodos: (ids: number[], updates: TodoUpdate) => Promise<void>

  // 工具方法
  getFilteredTodos: () => Todo[]
  getTodoById: (id: number) => Todo | undefined
  toggleTodoSelection: (id: number) => void
  selectAllTodos: () => void
  clearSelection: () => void
}

export const useTodoStore = create<TodoState>()(
  devtools(
    persist(
      (set, get) => ({
        // 初始状态
        todos: [],
        stats: null,
        loading: false,
        error: null,
        filters: {},
        sort: { field: 'createdAt', direction: 'desc' },
        selectedTodos: [],

        // 状态设置器
        setTodos: (todos) => set({ todos }),
        setStats: (stats) => set({ stats }),
        setLoading: (loading) => set({ loading }),
        setError: (error) => set({ error }),
        setFilters: (filters) => set({ filters }),
        setSort: (sort) => set({ sort }),
        setSelectedTodos: (selectedTodos) => set({ selectedTodos }),

        // API操作
        fetchTodos: async () => {
          const { filters, sort } = get()
          set({ loading: true, error: null })
          
          try {
            const todos = await todoApi.getTodos(filters, sort)
            set({ todos, loading: false })
          } catch (error) {
            set({ 
              error: error instanceof Error ? error.message : '获取任务失败',
              loading: false 
            })
          }
        },

        fetchStats: async () => {
          try {
            const stats = await todoApi.getStats()
            set({ stats })
          } catch (error) {
            console.error('获取统计信息失败:', error)
          }
        },

        createTodo: async (todoInput) => {
          set({ loading: true, error: null })
          
          try {
            const newTodo = await todoApi.createTodo(todoInput)
            const { todos } = get()
            set({ 
              todos: [newTodo, ...todos],
              loading: false 
            })
            
            // 更新统计信息
            get().fetchStats()
          } catch (error) {
            set({ 
              error: error instanceof Error ? error.message : '创建任务失败',
              loading: false 
            })
          }
        },

        updateTodo: async (id, updates) => {
          set({ loading: true, error: null })
          
          try {
            const updatedTodo = await todoApi.updateTodo(id, updates)
            const { todos } = get()
            const updatedTodos = todos.map(todo => 
              todo.id === id ? updatedTodo : todo
            )
            set({ 
              todos: updatedTodos,
              loading: false 
            })
            
            // 更新统计信息
            get().fetchStats()
          } catch (error) {
            set({ 
              error: error instanceof Error ? error.message : '更新任务失败',
              loading: false 
            })
          }
        },

        deleteTodo: async (id) => {
          set({ loading: true, error: null })
          
          try {
            await todoApi.deleteTodo(id)
            const { todos, selectedTodos } = get()
            const updatedTodos = todos.filter(todo => todo.id !== id)
            const updatedSelection = selectedTodos.filter(todoId => todoId !== id)
            
            set({ 
              todos: updatedTodos,
              selectedTodos: updatedSelection,
              loading: false 
            })
            
            // 更新统计信息
            get().fetchStats()
          } catch (error) {
            set({ 
              error: error instanceof Error ? error.message : '删除任务失败',
              loading: false 
            })
          }
        },

        deleteTodos: async (ids) => {
          set({ loading: true, error: null })
          
          try {
            await todoApi.deleteTodos(ids)
            const { todos } = get()
            const updatedTodos = todos.filter(todo => !ids.includes(todo.id))
            
            set({ 
              todos: updatedTodos,
              selectedTodos: [],
              loading: false 
            })
            
            // 更新统计信息
            get().fetchStats()
          } catch (error) {
            set({ 
              error: error instanceof Error ? error.message : '批量删除失败',
              loading: false 
            })
          }
        },

        updateTodos: async (ids, updates) => {
          set({ loading: true, error: null })
          
          try {
            const updatedTodos = await todoApi.updateTodos(ids, updates)
            const { todos } = get()
            const todoMap = new Map(updatedTodos.map(todo => [todo.id, todo]))
            
            const newTodos = todos.map(todo => 
              todoMap.has(todo.id) ? todoMap.get(todo.id)! : todo
            )
            
            set({ 
              todos: newTodos,
              loading: false 
            })
            
            // 更新统计信息
            get().fetchStats()
          } catch (error) {
            set({ 
              error: error instanceof Error ? error.message : '批量更新失败',
              loading: false 
            })
          }
        },

        // 工具方法
        getFilteredTodos: () => {
          const { todos, filters } = get()
          let filtered = [...todos]

          // 搜索过滤
          if (filters.search) {
            const searchLower = filters.search.toLowerCase()
            filtered = filtered.filter(todo => 
              todo.text.toLowerCase().includes(searchLower) ||
              todo.notes?.toLowerCase().includes(searchLower)
            )
          }

          // 完成状态过滤
          if (filters.completed !== undefined) {
            filtered = filtered.filter(todo => todo.completed === filters.completed)
          }

          // 优先级过滤
          if (filters.priority) {
            filtered = filtered.filter(todo => todo.priority === filters.priority)
          }

          // 标签过滤
          if (filters.tags && filters.tags.length > 0) {
            filtered = filtered.filter(todo => 
              todo.tags?.some(tag => filters.tags!.includes(tag))
            )
          }

          // 日期过滤
          if (filters.dueDate) {
            filtered = filtered.filter(todo => {
              if (!todo.dueDate) return false
              const dueDate = new Date(todo.dueDate)
              const from = filters.dueDate!.from ? new Date(filters.dueDate!.from) : null
              const to = filters.dueDate!.to ? new Date(filters.dueDate!.to) : null
              
              if (from && dueDate < from) return false
              if (to && dueDate > to) return false
              return true
            })
          }

          return filtered
        },

        getTodoById: (id) => {
          const { todos } = get()
          return todos.find(todo => todo.id === id)
        },

        toggleTodoSelection: (id) => {
          const { selectedTodos } = get()
          const isSelected = selectedTodos.includes(id)
          
          if (isSelected) {
            set({ selectedTodos: selectedTodos.filter(todoId => todoId !== id) })
          } else {
            set({ selectedTodos: [...selectedTodos, id] })
          }
        },

        selectAllTodos: () => {
          const { todos } = get()
          const allIds = todos.map(todo => todo.id)
          set({ selectedTodos: allIds })
        },

        clearSelection: () => {
          set({ selectedTodos: [] })
        },
      }),
      {
        name: 'todo-storage',
        partialize: (state) => ({
          filters: state.filters,
          sort: state.sort,
        }),
      }
    ),
    {
      name: 'todo-store',
    }
  )
) 