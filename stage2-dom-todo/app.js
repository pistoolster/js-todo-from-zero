// app.js - 主应用类
class TodoApp {
  constructor() {
    this.todos = JSON.parse(localStorage.getItem('todos') || '[]')
    this.filter = 'all'
    this.sortBy = 'createdAt'
    this.sortDirection = 'desc'
    this.selectedTodos = new Set()
    this.isLoading = false
    
    this.init()
  }

  init() {
    try {
      this.setupEventListeners()
      this.render()
      this.updateStats()
      console.log('✅ Todo应用初始化成功')
    } catch (error) {
      console.error('❌ 应用初始化失败:', error)
      this.showError('应用初始化失败，请刷新页面重试')
    }
  }

  // 错误处理
  showError(message) {
    const errorDiv = document.createElement('div')
    errorDiv.className = 'error-message'
    errorDiv.textContent = message
    errorDiv.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #ef4444;
      color: white;
      padding: 12px 20px;
      border-radius: 8px;
      z-index: 1000;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `
    document.body.appendChild(errorDiv)
    
    setTimeout(() => {
      errorDiv.remove()
    }, 5000)
  }

  // 性能优化：防抖函数
  debounce(func, wait) {
    let timeout
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout)
        func(...args)
      }
      clearTimeout(timeout)
      timeout = setTimeout(later, wait)
    }
  }

  // 性能优化：节流函数
  throttle(func, limit) {
    let inThrottle
    return function() {
      const args = arguments
      const context = this
      if (!inThrottle) {
        func.apply(context, args)
        inThrottle = true
        setTimeout(() => inThrottle = false, limit)
      }
    }
  }

  setupEventListeners() {
    // 添加任务
    const addForm = document.getElementById('addForm')
    const todoInput = document.getElementById('todoInput')
    const prioritySelect = document.getElementById('prioritySelect')

    addForm.addEventListener('submit', (e) => {
      e.preventDefault()
      this.addTodo()
    })

    // 防抖搜索
    const searchInput = document.getElementById('searchInput')
    const debouncedSearch = this.debounce((value) => {
      this.filterTodos(value)
    }, 300)
    
    searchInput.addEventListener('input', (e) => {
      debouncedSearch(e.target.value)
    })

    // 过滤按钮
    document.getElementById('filterAll').addEventListener('click', () => this.setFilter('all'))
    document.getElementById('filterPending').addEventListener('click', () => this.setFilter('pending'))
    document.getElementById('filterDone').addEventListener('click', () => this.setFilter('done'))

    // 排序
    document.getElementById('sortSelect').addEventListener('change', (e) => {
      this.setSort(e.target.value)
    })

    // 批量操作
    document.getElementById('selectAll').addEventListener('click', () => this.selectAll())
    document.getElementById('deleteSelected').addEventListener('click', () => this.deleteSelected())
    document.getElementById('completeSelected').addEventListener('click', () => this.completeSelected())

    // 键盘快捷键
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
          case 'Enter':
            e.preventDefault()
            this.addTodo()
            break
          case 'a':
            e.preventDefault()
            this.selectAll()
            break
          case 'Delete':
            e.preventDefault()
            this.deleteSelected()
            break
        }
      }
      
      if (e.key === 'Escape') {
        this.clearSelection()
      }
    })

    // 错误边界：全局错误处理
    window.addEventListener('error', (e) => {
      console.error('全局错误:', e.error)
      this.showError('发生未知错误，请刷新页面重试')
    })

    // 错误边界：未处理的Promise拒绝
    window.addEventListener('unhandledrejection', (e) => {
      console.error('未处理的Promise拒绝:', e.reason)
      this.showError('操作失败，请重试')
      e.preventDefault()
    })
  }

  // 可访问性支持
  announceToScreenReader(message) {
    const announcement = document.createElement('div')
    announcement.setAttribute('aria-live', 'polite')
    announcement.setAttribute('aria-atomic', 'true')
    announcement.className = 'sr-only'
    announcement.textContent = message
    document.body.appendChild(announcement)
    
    setTimeout(() => {
      announcement.remove()
    }, 1000)
  }

  addTodo() {
    try {
      const input = document.getElementById('todoInput')
      const prioritySelect = document.getElementById('prioritySelect')
      
      const text = input.value.trim()
      const priority = prioritySelect.value
      
      if (!text) {
        this.showError('请输入任务内容')
        return
      }
      
      const todo = {
        id: Date.now(),
        text,
        done: false,
        priority,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      
      this.todos.unshift(todo)
      this.saveTodos()
      this.render()
      this.updateStats()
      
      input.value = ''
      input.focus()
      
      this.announceToScreenReader(`已添加任务：${text}`)
      this.showSuccess(`✅ 任务已添加: ${text}`)
      
    } catch (error) {
      console.error('添加任务失败:', error)
      this.showError('添加任务失败，请重试')
    }
  }

  showSuccess(message) {
    const successDiv = document.createElement('div')
    successDiv.className = 'success-message'
    successDiv.textContent = message
    successDiv.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #10b981;
      color: white;
      padding: 12px 20px;
      border-radius: 8px;
      z-index: 1000;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `
    document.body.appendChild(successDiv)
    
    setTimeout(() => {
      successDiv.remove()
    }, 3000)
  }

  // 删除任务
  deleteTodo(id) {
    try {
      const index = this.todos.findIndex(todo => todo.id === id)
      if (index !== -1) {
        const deletedTodo = this.todos.splice(index, 1)[0]
        this.saveTodos()
        this.render()
        this.updateStats()
        this.announceToScreenReader(`已删除任务: ${deletedTodo.text}`)
        this.showSuccess(`✅ 已删除任务: ${deletedTodo.text}`)
      }
    } catch (error) {
      console.error('删除任务失败:', error)
      this.showError('删除任务失败，请重试')
    }
  }

  // 切换任务状态
  toggleTodo(id) {
    try {
      const todo = this.todos.find(todo => todo.id === id)
      if (todo) {
        todo.done = !todo.done
        todo.updatedAt = new Date().toISOString()
        this.saveTodos()
        this.render()
        this.updateStats()
        const status = todo.done ? '完成' : '未完成'
        this.announceToScreenReader(`任务状态已切换: ${todo.text} (${status})`)
        this.showSuccess(`✅ 任务状态已切换: ${todo.text} (${status})`)
      }
    } catch (error) {
      console.error('切换任务状态失败:', error)
      this.showError('切换任务状态失败，请重试')
    }
  }

  // 编辑任务
  editTodo(id) {
    try {
      const todo = this.todos.find(todo => todo.id === id)
      if (!todo) return
      
      const newText = prompt('编辑任务:', todo.text)
      if (newText !== null && newText.trim() !== '') {
        todo.text = newText.trim()
        todo.updatedAt = new Date().toISOString()
        this.saveTodos()
        this.render()
        this.updateStats()
        this.announceToScreenReader(`任务已编辑: ${todo.text}`)
        this.showSuccess(`✅ 任务已编辑: ${todo.text}`)
      }
    } catch (error) {
      console.error('编辑任务失败:', error)
      this.showError('编辑任务失败，请重试')
    }
  }

  // 设置过滤条件
  setFilter(filter) {
    this.filter = filter
    
    // 更新按钮状态
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === filter)
    })
    
    this.render()
    this.updateStats()
  }

  // 获取过滤后的任务
  getFilteredTodos() {
    let filtered = this.todos
    
    // 按状态过滤
    switch (this.filter) {
      case 'done':
        filtered = filtered.filter(todo => todo.done)
        break
      case 'pending':
        filtered = filtered.filter(todo => !todo.done)
        break
    }
    
    // 按关键词搜索
    if (this.searchKeyword) {
      filtered = filtered.filter(todo => 
        todo.text.toLowerCase().includes(this.searchKeyword.toLowerCase())
      )
    }
    
    // 新增：排序
    filtered = this.sortTodos(filtered)
    
    return filtered
  }

  // 新增：排序任务
  sortTodos(todos) {
    return todos.sort((a, b) => {
      let aValue, bValue
      
      switch (this.sortBy) {
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 }
          aValue = priorityOrder[a.priority] || 2
          bValue = priorityOrder[b.priority] || 2
          break
        case 'text':
          aValue = a.text.toLowerCase()
          bValue = b.text.toLowerCase()
          break
        case 'createdAt':
        default:
          aValue = new Date(a.createdAt)
          bValue = new Date(b.createdAt)
          break
      }
      
      if (this.sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })
  }

  // 渲染任务列表
  render() {
    const filteredTodos = this.getFilteredTodos()
    
    if (filteredTodos.length === 0) {
      this.renderEmptyState()
    } else {
      this.renderTodoList(filteredTodos)
    }
    
    this.updateStats()
    this.updateBulkActionButtons()
  }

  // 渲染空状态
  renderEmptyState() {
    let message = '暂无任务'
    
    if (this.searchKeyword) {
      message = `未找到包含 "${this.searchKeyword}" 的任务`
    } else if (this.filter === 'done') {
      message = '暂无已完成的任务'
    } else if (this.filter === 'pending') {
      message = '暂无待完成的任务'
    }
    
    this.todoList.innerHTML = `
      <div class="empty-state">
        <h3>📝 ${message}</h3>
        <p>开始添加你的第一个任务吧！</p>
      </div>
    `
  }

  // 渲染任务列表
  renderTodoList(todos) {
    this.todoList.innerHTML = todos.map(todo => this.renderTodoItem(todo)).join('')
    
    // 绑定任务项事件
    this.bindTodoItemEvents()
  }

  // 渲染单个任务项
  renderTodoItem(todo) {
    const priorityEmoji = this.getPriorityEmoji(todo.priority)
    const date = new Date(todo.createdAt).toLocaleDateString()
    
    return `
      <li class="todo-item ${todo.done ? 'done' : ''}" data-id="${todo.id}">
        <input 
          type="checkbox" 
          class="todo-checkbox" 
          ${todo.done ? 'checked' : ''}
        >
        <div class="todo-content">
          <span class="todo-priority">${priorityEmoji}</span>
          <span class="todo-text">${this.escapeHtml(todo.text)}</span>
          <span class="todo-date">${date}</span>
        </div>
        <div class="todo-actions">
          <button class="edit-btn" onclick="todoApp.editTodo(${todo.id})">
            编辑
          </button>
          <button class="delete-btn" onclick="todoApp.deleteTodo(${todo.id})">
            删除
          </button>
        </div>
      </li>
    `
  }

  // 绑定任务项事件
  bindTodoItemEvents() {
    // 复选框事件
    this.todoList.querySelectorAll('.todo-checkbox').forEach(checkbox => {
      checkbox.addEventListener('change', (e) => {
        const todoItem = e.target.closest('.todo-item')
        const id = parseInt(todoItem.dataset.id)
        this.toggleTodo(id)
      })
    })
    
    // 任务项点击事件（除了按钮区域）
    this.todoList.querySelectorAll('.todo-item').forEach(item => {
      item.addEventListener('click', (e) => {
        // 如果点击的是按钮或复选框，不处理
        if (e.target.tagName === 'BUTTON' || e.target.type === 'checkbox') {
          return
        }
        
        const id = parseInt(item.dataset.id)
        this.toggleTodo(id)
      })
    })
  }

  // 更新统计信息
  updateStats() {
    const total = this.todos.length
    const done = this.todos.filter(todo => todo.done).length
    const pending = total - done
    
    let statsText = `总任务数: ${total} | 已完成: ${done} | 待完成: ${pending}`
    
    if (total > 0) {
      const completionRate = Math.round((done / total) * 100)
      statsText += ` | 完成率: ${completionRate}%`
    }
    
    this.statsText.textContent = statsText
  }

  // 获取优先级表情符号
  getPriorityEmoji(priority) {
    switch (priority) {
      case 'high': return '🔴'
      case 'medium': return '🟡'
      case 'low': return '🟢'
      default: return '🟡'
    }
  }

  // 保存到本地存储
  saveTodos() {
    try {
      localStorage.setItem('todos', JSON.stringify(this.todos))
    } catch (error) {
      console.error('保存失败:', error)
      this.showError('保存失败，请检查浏览器存储空间')
    }
  }

  // 从本地存储加载
  loadTodos() {
    try {
      const saved = localStorage.getItem('todos')
      if (saved) {
        this.todos = JSON.parse(saved)
      }
    } catch (error) {
      console.error('加载失败:', error)
      this.showError('加载失败，使用空数据')
      this.todos = []
    }
  }

  // 显示消息
  showMessage(message, type = 'info') {
    // 创建消息元素
    const messageEl = document.createElement('div')
    messageEl.className = `message message-${type}`
    messageEl.textContent = message
    messageEl.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 12px 20px;
      border-radius: 8px;
      color: white;
      font-weight: 500;
      z-index: 1000;
      animation: slideInRight 0.3s ease;
      max-width: 300px;
    `
    
    // 根据类型设置背景色
    const colors = {
      success: '#28a745',
      error: '#dc3545',
      info: '#17a2b8',
      warning: '#ffc107'
    }
    messageEl.style.backgroundColor = colors[type] || colors.info
    
    // 添加到页面
    document.body.appendChild(messageEl)
    
    // 3秒后自动移除
    setTimeout(() => {
      messageEl.style.animation = 'slideOutRight 0.3s ease'
      setTimeout(() => {
        if (messageEl.parentNode) {
          messageEl.parentNode.removeChild(messageEl)
        }
      }, 300)
    }, 3000)
  }

  // HTML转义
  escapeHtml(text) {
    const div = document.createElement('div')
    div.textContent = text
    return div.innerHTML
  }
}

// 添加动画样式
const style = document.createElement('style')
style.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOutRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
`
document.head.appendChild(style)

// 初始化应用
let todoApp
document.addEventListener('DOMContentLoaded', () => {
  todoApp = new TodoApp()
  
  // 添加一些示例数据（如果为空）
  if (todoApp.todos.length === 0) {
    const sampleTodos = [
      { id: Date.now(), text: '学习JavaScript DOM操作', done: false, priority: 'high', createdAt: new Date().toISOString() },
      { id: Date.now() + 1, text: '完成Todo应用开发', done: false, priority: 'high', createdAt: new Date().toISOString() },
      { id: Date.now() + 2, text: '学习CSS动画效果', done: false, priority: 'medium', createdAt: new Date().toISOString() }
    ]
    todoApp.todos = sampleTodos
    todoApp.saveTodos()
    todoApp.render()
  }
}) 