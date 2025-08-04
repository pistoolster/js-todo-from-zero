// pages/add/add.ts - 添加任务页面

import { TodoInput } from '../../types/todo'
import { todoService } from '../../services/todo'
import { storageService } from '../../services/storage'

Page({
  data: {
    form: {
      text: '',
      priority: 'medium' as 'low' | 'medium' | 'high',
      dueDate: ''
    } as TodoInput,
    loading: false,
    errors: {} as Record<string, string>
  },

  onLoad() {
    console.log('添加任务页面加载')
  },

  // 输入任务内容
  onTextInput(e: any) {
    const text = e.detail.value
    this.setData({
      'form.text': text
    })
    this.validateField('text', text)
  },

  // 选择优先级
  onPriorityChange(e: any) {
    const priority = e.detail.value
    this.setData({
      'form.priority': priority
    })
  },

  // 选择截止日期
  onDateChange(e: any) {
    const dueDate = e.detail.value
    this.setData({
      'form.dueDate': dueDate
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
    const { form } = this.data
    let isValid = true
    
    isValid = this.validateField('text', form.text) && isValid
    
    return isValid
  },

  // 提交表单
  async onSubmit() {
    if (!this.validateForm()) {
      wx.showToast({
        title: '请检查输入内容',
        icon: 'error'
      })
      return
    }

    try {
      this.setData({ loading: true })
      
      const { form } = this.data
      const todoInput: TodoInput = {
        text: form.text.trim(),
        priority: form.priority,
        dueDate: form.dueDate ? new Date(form.dueDate) : undefined
      }

      // 添加到云端或本地
      const isLoggedIn = wx.getStorageSync('openid')
      
      if (isLoggedIn) {
        await todoService.addTodo(todoInput)
      } else {
        // 保存到本地
        const localTodos = storageService.getTodos()
        const newTodo = {
          id: Date.now().toString(36) + Math.random().toString(36).substr(2),
          text: todoInput.text,
          completed: false,
          priority: todoInput.priority || 'medium',
          dueDate: todoInput.dueDate,
          createTime: new Date(),
          updateTime: new Date(),
          synced: false
        }
        localTodos.unshift(newTodo)
        storageService.saveTodos(localTodos)
      }

      wx.showToast({
        title: '添加成功',
        icon: 'success'
      })

      // 返回上一页
      setTimeout(() => {
        wx.navigateBack()
      }, 1500)

    } catch (error) {
      console.error('添加任务失败:', error)
      wx.showToast({
        title: '添加失败',
        icon: 'error'
      })
    } finally {
      this.setData({ loading: false })
    }
  },

  // 重置表单
  onReset() {
    this.setData({
      form: {
        text: '',
        priority: 'medium',
        dueDate: ''
      },
      errors: {}
    })
  },

  // 返回上一页
  onBack() {
    wx.navigateBack()
  }
}) 