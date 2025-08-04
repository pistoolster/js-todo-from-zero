// pages/index/index.ts - 首页逻辑

import { Todo, TodoFilter, TodoStats } from '../../types/todo'
import { todoService } from '../../services/todo'
import { authService } from '../../services/auth'
import { storageService } from '../../services/storage'

Page({
  data: {
    todos: [] as Todo[],
    filteredTodos: [] as Todo[],
    loading: false,
    userInfo: null as any,
    isLoggedIn: false,
    filter: {
      status: 'all',
      priority: 'all',
      search: ''
    } as TodoFilter,
    stats: {
      total: 0,
      completed: 0,
      active: 0,
      completionRate: 0
    } as TodoStats
  },

  onLoad() {
    console.log('首页加载')
    this.checkAuth()
    this.loadTodos()
  },

  onShow() {
    console.log('首页显示')
    this.refreshTodos()
  },

  onPullDownRefresh() {
    console.log('下拉刷新')
    this.refreshTodos().then(() => {
      wx.stopPullDownRefresh()
    })
  },

  // 检查用户授权
  async checkAuth() {
    const { isLoggedIn, userInfo } = authService.checkLoginStatus()
    this.setData({ isLoggedIn, userInfo })
    
    if (!isLoggedIn) {
      const hasAuth = await authService.checkUserAuth()
      if (!hasAuth) {
        this.showLoginModal()
      }
    }
  },

  // 显示登录弹窗
  showLoginModal() {
    wx.showModal({
      title: '需要登录',
      content: '请先登录以使用完整功能',
      confirmText: '去登录',
      cancelText: '稍后',
      success: (res) => {
        if (res.confirm) {
          this.handleLogin()
        }
      }
    })
  },

  // 处理登录
  async handleLogin() {
    try {
      wx.showLoading({ title: '登录中...' })
      const { userInfo } = await authService.login()
      this.setData({ isLoggedIn: true, userInfo })
      wx.hideLoading()
      wx.showToast({ title: '登录成功', icon: 'success' })
    } catch (error) {
      wx.hideLoading()
      wx.showToast({ title: '登录失败', icon: 'error' })
    }
  },

  // 加载任务列表
  async loadTodos() {
    try {
      this.setData({ loading: true })
      
      let todos: Todo[]
      if (this.data.isLoggedIn) {
        // 从云端加载
        todos = await todoService.getTodos(this.data.filter)
      } else {
        // 从本地加载
        todos = storageService.getTodos()
      }
      
      this.setData({ todos })
      this.filterTodos()
      this.calculateStats()
    } catch (error) {
      console.error('加载任务失败:', error)
      wx.showToast({ title: '加载失败', icon: 'error' })
    } finally {
      this.setData({ loading: false })
    }
  },

  // 刷新任务列表
  async refreshTodos() {
    await this.loadTodos()
  },

  // 过滤任务
  filterTodos() {
    let filtered = [...this.data.todos]

    // 状态过滤
    if (this.data.filter.status !== 'all') {
      filtered = filtered.filter(todo => 
        this.data.filter.status === 'completed' ? todo.completed : !todo.completed
      )
    }

    // 优先级过滤
    if (this.data.filter.priority !== 'all') {
      filtered = filtered.filter(todo => 
        todo.priority === this.data.filter.priority
      )
    }

    // 搜索过滤
    if (this.data.filter.search) {
      const searchText = this.data.filter.search.toLowerCase()
      filtered = filtered.filter(todo => 
        todo.text.toLowerCase().includes(searchText)
      )
    }

    this.setData({ filteredTodos: filtered })
  },

  // 计算统计信息
  calculateStats() {
    const todos = this.data.todos
    const total = todos.length
    const completed = todos.filter(todo => todo.completed).length
    const active = total - completed
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0

    this.setData({
      stats: { total, completed, active, completionRate }
    })
  },

  // 切换任务状态
  async toggleTodo(e: any) {
    const { id } = e.currentTarget.dataset
    const todo = this.data.todos.find(t => t.id === id)
    
    if (!todo) return

    try {
      const updatedTodo = { ...todo, completed: !todo.completed }
      
      if (this.data.isLoggedIn && todo._id) {
        // 更新云端
        await todoService.updateTodo(todo._id, { completed: updatedTodo.completed })
      }
      
      // 更新本地
      const todos = this.data.todos.map(t => 
        t.id === id ? updatedTodo : t
      )
      
      this.setData({ todos })
      this.filterTodos()
      this.calculateStats()
      
      // 保存到本地
      storageService.saveTodos(todos)
      
      wx.showToast({ 
        title: updatedTodo.completed ? '任务完成' : '任务恢复', 
        icon: 'success' 
      })
    } catch (error) {
      console.error('切换任务状态失败:', error)
      wx.showToast({ title: '操作失败', icon: 'error' })
    }
  },

  // 删除任务
  async deleteTodo(e: any) {
    const { id } = e.currentTarget.dataset
    
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这个任务吗？',
      success: async (res) => {
        if (res.confirm) {
          try {
            const todo = this.data.todos.find(t => t.id === id)
            
            if (this.data.isLoggedIn && todo?._id) {
              // 从云端删除
              await todoService.deleteTodo(todo._id)
            }
            
            // 从本地删除
            const todos = this.data.todos.filter(t => t.id !== id)
            this.setData({ todos })
            this.filterTodos()
            this.calculateStats()
            
            // 保存到本地
            storageService.saveTodos(todos)
            
            wx.showToast({ title: '删除成功', icon: 'success' })
          } catch (error) {
            console.error('删除任务失败:', error)
            wx.showToast({ title: '删除失败', icon: 'error' })
          }
        }
      }
    })
  },

  // 搜索任务
  onSearch(e: any) {
    const search = e.detail.value
    this.setData({
      'filter.search': search
    })
    this.filterTodos()
  },

  // 切换状态过滤
  onStatusFilter(e: any) {
    const status = e.currentTarget.dataset.status
    this.setData({
      'filter.status': status
    })
    this.filterTodos()
  },

  // 切换优先级过滤
  onPriorityFilter(e: any) {
    const priority = e.currentTarget.dataset.priority
    this.setData({
      'filter.priority': priority
    })
    this.filterTodos()
  },

  // 跳转到添加页面
  onAddTodo() {
    wx.navigateTo({
      url: '/pages/add/add'
    })
  },

  // 跳转到任务详情
  onTodoDetail(e: any) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    })
  },

  // 清空已完成任务
  async clearCompleted() {
    const completedCount = this.data.stats.completed
    
    if (completedCount === 0) {
      wx.showToast({ title: '没有已完成的任务', icon: 'none' })
      return
    }

    wx.showModal({
      title: '确认清空',
      content: `确定要清空 ${completedCount} 个已完成的任务吗？`,
      success: async (res) => {
        if (res.confirm) {
          try {
            if (this.data.isLoggedIn) {
              // 从云端清空
              await todoService.clearCompletedTodos()
            }
            
            // 从本地清空
            const todos = this.data.todos.filter(todo => !todo.completed)
            this.setData({ todos })
            this.filterTodos()
            this.calculateStats()
            
            // 保存到本地
            storageService.saveTodos(todos)
            
            wx.showToast({ title: '清空成功', icon: 'success' })
          } catch (error) {
            console.error('清空任务失败:', error)
            wx.showToast({ title: '清空失败', icon: 'error' })
          }
        }
      }
    })
  },

  // 分享
  onShareAppMessage() {
    return {
      title: '我的Todo清单',
      path: '/pages/index/index',
      imageUrl: '/images/share.png'
    }
  },

  onShareTimeline() {
    return {
      title: '我的Todo清单',
      imageUrl: '/images/share.png'
    }
  }
}) 