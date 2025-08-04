// pages/detail/detail.ts - 任务详情页面

import { Todo, TodoUpdate } from '../../types/todo'
import { todoService } from '../../services/todo'
import { storageService } from '../../services/storage'

Page({
  data: {
    todo: null as Todo | null,
    loading: false,
    editing: false,
    editForm: {
      text: '',
      priority: 'medium' as 'low' | 'medium' | 'high',
      dueDate: ''
    },
    errors: {} as Record<string, string>
  },

  onLoad(options: any) {
    console.log('详情页加载', options)
    const { id } = options
    if (id) {
      this.loadTodoDetail(id)
    }
  },

  // 加载任务详情
  async loadTodoDetail(id: string) {
    try {
      this.setData({ loading: true })
      
      let todo: Todo | null = null
      const isLoggedIn = wx.getStorageSync('openid')
      
      if (isLoggedIn) {
        todo = await todoService.getTodoById(id)
      } else {
        // 从本地获取
        const localTodos = storageService.getTodos()
        todo = localTodos.find(t => t.id === id) || null
      }
      
      if (todo) {
        this.setData({ 
          todo,
          editForm: {
            text: todo.text,
            priority: todo.priority,
            dueDate: todo.dueDate ? this.formatDateForInput(todo.dueDate) : ''
          }
        })
      } else {
        wx.showToast({
          title: '任务不存在',
          icon: 'error'
        })
        setTimeout(() => {
          wx.navigateBack()
        }, 1500)
      }
    } catch (error) {
      console.error('加载任务详情失败:', error)
      wx.showToast({
        title: '加载失败',
        icon: 'error'
      })
    } finally {
      this.setData({ loading: false })
    }
  },

  // 切换编辑模式
  toggleEdit() {
    this.setData({ editing: !this.data.editing })
  },

  // 输入任务内容
  onTextInput(e: any) {
    const text = e.detail.value
    this.setData({
      'editForm.text': text
    })
    this.validateField('text', text)
  },

  // 选择优先级
  onPriorityChange(e: any) {
    const priority = e.detail.value
    this.setData({
      'editForm.priority': priority
    })
  },

  // 选择截止日期
  onDateChange(e: any) {
    const dueDate = e.detail.value
    this.setData({
      'editForm.dueDate': dueDate
    })
  },

  // 验证字段
  validateField(field: string, value: string): boolean {
    const errors = { ...this.data.errors }
    
    switch (field) {
      case 'text':
        if (!value.trim()) {
          errors.text = '请输入任务内容'
        } else if (value.length > 100) {
          errors.text = '任务内容不能超过100个字符'
        } else {
          delete errors.text
        }
        break
    }
    
    this.setData({ errors })
    return !errors[field]
  },

  // 验证表单
  validateForm(): boolean {
    const { editForm } = this.data
    let isValid = true
    
    isValid = this.validateField('text', editForm.text) && isValid
    
    return isValid
  },

  // 保存编辑
  async onSave() {
    if (!this.validateForm()) {
      wx.showToast({
        title: '请检查输入内容',
        icon: 'error'
      })
      return
    }

    try {
      this.setData({ loading: true })
      
      const { todo, editForm } = this.data
      if (!todo) return
      
      const updates: TodoUpdate = {
        text: editForm.text.trim(),
        priority: editForm.priority,
        dueDate: editForm.dueDate ? new Date(editForm.dueDate) : undefined
      }

      const isLoggedIn = wx.getStorageSync('openid')
      
      if (isLoggedIn) {
        await todoService.updateTodo(todo._id!, updates)
      } else {
        // 更新本地数据
        const localTodos = storageService.getTodos()
        const updatedTodos = localTodos.map(t => 
          t.id === todo.id ? { ...t, ...updates, updateTime: new Date(), synced: false } : t
        )
        storageService.saveTodos(updatedTodos)
      }

      // 更新页面数据
      this.setData({
        todo: { ...todo, ...updates, updateTime: new Date() },
        editing: false
      })

      wx.showToast({
        title: '保存成功',
        icon: 'success'
      })
    } catch (error) {
      console.error('保存失败:', error)
      wx.showToast({
        title: '保存失败',
        icon: 'error'
      })
    } finally {
      this.setData({ loading: false })
    }
  },

  // 取消编辑
  onCancel() {
    const { todo } = this.data
    if (todo) {
      this.setData({
        editing: false,
        editForm: {
          text: todo.text,
          priority: todo.priority,
          dueDate: todo.dueDate ? this.formatDateForInput(todo.dueDate) : ''
        },
        errors: {}
      })
    }
  },

  // 删除任务
  onDelete() {
    const { todo } = this.data
    if (!todo) return

    wx.showModal({
      title: '确认删除',
      content: '确定要删除这个任务吗？删除后无法恢复。',
      confirmText: '删除',
      confirmColor: '#ff4444',
      success: async (res) => {
        if (res.confirm) {
          await this.deleteTodo()
        }
      }
    })
  },

  // 执行删除
  async deleteTodo() {
    try {
      this.setData({ loading: true })
      
      const { todo } = this.data
      if (!todo) return

      const isLoggedIn = wx.getStorageSync('openid')
      
      if (isLoggedIn) {
        await todoService.deleteTodo(todo._id!)
      } else {
        // 删除本地数据
        const localTodos = storageService.getTodos()
        const updatedTodos = localTodos.filter(t => t.id !== todo.id)
        storageService.saveTodos(updatedTodos)
      }

      wx.showToast({
        title: '删除成功',
        icon: 'success'
      })

      setTimeout(() => {
        wx.navigateBack()
      }, 1500)
    } catch (error) {
      console.error('删除失败:', error)
      wx.showToast({
        title: '删除失败',
        icon: 'error'
      })
    } finally {
      this.setData({ loading: false })
    }
  },

  // 切换任务状态
  async onToggleStatus() {
    try {
      const { todo } = this.data
      if (!todo) return

      const isLoggedIn = wx.getStorageSync('openid')
      
      if (isLoggedIn) {
        await todoService.updateTodo(todo._id!, { completed: !todo.completed })
      } else {
        // 更新本地数据
        const localTodos = storageService.getTodos()
        const updatedTodos = localTodos.map(t => 
          t.id === todo.id ? { ...t, completed: !t.completed, updateTime: new Date(), synced: false } : t
        )
        storageService.saveTodos(updatedTodos)
      }

      // 更新页面数据
      this.setData({
        todo: { ...todo, completed: !todo.completed, updateTime: new Date() }
      })

      wx.showToast({
        title: todo.completed ? '标记为未完成' : '标记为已完成',
        icon: 'success'
      })
    } catch (error) {
      console.error('更新状态失败:', error)
      wx.showToast({
        title: '更新失败',
        icon: 'error'
      })
    }
  },

  // 分享任务
  onShare() {
    const { todo } = this.data
    if (!todo) return

    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    })
  },

  // 格式化日期为输入框格式
  formatDateForInput(date: Date | string): string {
    const d = new Date(date)
    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  },

  // 返回上一页
  onBack() {
    wx.navigateBack()
  },

  // 分享给朋友
  onShareAppMessage() {
    const { todo } = this.data
    return {
      title: todo ? `任务：${todo.text}` : '我的Todo任务',
      path: '/pages/index/index',
      imageUrl: '/images/share.png'
    }
  },

  // 分享到朋友圈
  onShareTimeline() {
    const { todo } = this.data
    return {
      title: todo ? `任务：${todo.text}` : '我的Todo任务',
      imageUrl: '/images/share.png'
    }
  }
}) 