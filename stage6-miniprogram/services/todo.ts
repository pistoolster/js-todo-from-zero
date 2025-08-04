// services/todo.ts - Todo服务类

import { Todo, TodoInput, TodoUpdate, TodoFilter } from '../types/todo'

class TodoService {
  private db = wx.cloud.database()
  private collection = this.db.collection('todos')

  // 获取任务列表
  async getTodos(filter?: TodoFilter): Promise<Todo[]> {
    try {
      let query = this.collection.where({
        _openid: wx.getStorageSync('openid')
      })

      // 状态过滤
      if (filter?.status && filter.status !== 'all') {
        query = query.where({
          completed: filter.status === 'completed'
        })
      }

      // 优先级过滤
      if (filter?.priority && filter.priority !== 'all') {
        query = query.where({
          priority: filter.priority
        })
      }

      const { data } = await query
        .orderBy('createTime', 'desc')
        .get()

      let todos = data

      // 搜索过滤
      if (filter?.search) {
        const searchText = filter.search.toLowerCase()
        todos = todos.filter(todo => 
          todo.text.toLowerCase().includes(searchText)
        )
      }

      return todos
    } catch (error) {
      console.error('获取任务失败:', error)
      throw error
    }
  }

  // 根据ID获取任务
  async getTodoById(id: string): Promise<Todo | null> {
    try {
      const { data } = await this.collection.doc(id).get()
      return data[0] || null
    } catch (error) {
      console.error('获取任务详情失败:', error)
      throw error
    }
  }

  // 添加任务
  async addTodo(todoInput: TodoInput): Promise<Todo> {
    try {
      const todo: Omit<Todo, '_id'> = {
        id: this.generateId(),
        text: todoInput.text,
        completed: false,
        priority: todoInput.priority || 'medium',
        dueDate: todoInput.dueDate,
        createTime: new Date(),
        updateTime: new Date(),
        synced: true
      }

      const { _id } = await this.collection.add({
        data: todo
      })

      return { ...todo, _id }
    } catch (error) {
      console.error('添加任务失败:', error)
      throw error
    }
  }

  // 更新任务
  async updateTodo(id: string, updates: TodoUpdate): Promise<void> {
    try {
      await this.collection.doc(id).update({
        data: {
          ...updates,
          updateTime: new Date()
        }
      })
    } catch (error) {
      console.error('更新任务失败:', error)
      throw error
    }
  }

  // 删除任务
  async deleteTodo(id: string): Promise<void> {
    try {
      await this.collection.doc(id).remove()
    } catch (error) {
      console.error('删除任务失败:', error)
      throw error
    }
  }

  // 批量更新任务
  async batchUpdateTodos(updates: Array<{ id: string; updates: TodoUpdate }>): Promise<void> {
    try {
      const promises = updates.map(({ id, updates }) => 
        this.updateTodo(id, updates)
      )
      await Promise.all(promises)
    } catch (error) {
      console.error('批量更新任务失败:', error)
      throw error
    }
  }

  // 批量删除任务
  async batchDeleteTodos(ids: string[]): Promise<void> {
    try {
      const promises = ids.map(id => this.deleteTodo(id))
      await Promise.all(promises)
    } catch (error) {
      console.error('批量删除任务失败:', error)
      throw error
    }
  }

  // 清空已完成任务
  async clearCompletedTodos(): Promise<void> {
    try {
      const completedTodos = await this.getTodos({ status: 'completed' })
      const ids = completedTodos.map(todo => todo._id!).filter(Boolean)
      await this.batchDeleteTodos(ids)
    } catch (error) {
      console.error('清空已完成任务失败:', error)
      throw error
    }
  }

  // 生成唯一ID
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
  }

  // 同步本地数据到云端
  async syncLocalTodos(localTodos: Todo[]): Promise<void> {
    try {
      const unsyncedTodos = localTodos.filter(todo => !todo.synced)
      
      for (const todo of unsyncedTodos) {
        if (todo._id) {
          // 更新已存在的任务
          await this.updateTodo(todo._id, {
            text: todo.text,
            completed: todo.completed,
            priority: todo.priority,
            dueDate: todo.dueDate
          })
        } else {
          // 添加新任务
          await this.addTodo({
            text: todo.text,
            priority: todo.priority,
            dueDate: todo.dueDate
          })
        }
      }
    } catch (error) {
      console.error('同步本地数据失败:', error)
      throw error
    }
  }
}

export const todoService = new TodoService() 