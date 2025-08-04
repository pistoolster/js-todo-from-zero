import { stateManager } from '@/services/stateManager'
import { Todo, TodoInput, Priority, FilterOptions, SortOptions } from '@/types/todo'

// Todo应用主类
export class TodoApp {
  private currentState = stateManager.getState()

  constructor() {
    this.init()
  }

  private async init(): Promise<void> {
    this.bindEvents()
    this.subscribeToState()
    
    // 加载初始数据
    await stateManager.loadCurrentUser()
    await stateManager.loadTodos()
    await stateManager.loadStats()
  }

  private bindEvents(): void {
    // 添加任务表单
    const addTodoForm = document.getElementById('addTodoForm') as HTMLFormElement
    if (addTodoForm) {
      addTodoForm.addEventListener('submit', (e) => {
        e.preventDefault()
        this.handleAddTodo()
      })
    }

    // 搜索输入
    const searchInput = document.getElementById('searchInput') as HTMLInputElement
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const target = e.target as HTMLInputElement
        this.handleSearch(target.value)
      })
    }

    // 过滤按钮
    const filterBtns = document.querySelectorAll('.filter-btn')
    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const target = e.target as HTMLButtonElement
        this.handleFilter(target.dataset.filter as any)
      })
    })

    // 排序选择
    const sortSelect = document.getElementById('sortSelect') as HTMLSelectElement
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        const target = e.target as HTMLSelectElement
        this.handleSort(target.value)
      })
    }

    // 批量操作按钮
    const batchCompleteBtn = document.getElementById('batchComplete')
    if (batchCompleteBtn) {
      batchCompleteBtn.addEventListener('click', () => {
        this.handleBatchComplete()
      })
    }

    const batchDeleteBtn = document.getElementById('batchDelete')
    if (batchDeleteBtn) {
      batchDeleteBtn.addEventListener('click', () => {
        this.handleBatchDelete()
      })
    }

    // 导出按钮
    const exportBtn = document.getElementById('exportTodos')
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        this.handleExport()
      })
    }

    // 导入按钮
    const importInput = document.getElementById('importTodos') as HTMLInputElement
    if (importInput) {
      importInput.addEventListener('change', (e) => {
        const target = e.target as HTMLInputElement
        if (target.files && target.files[0]) {
          this.handleImport(target.files[0])
        }
      })
    }
  }

  private subscribeToState(): void {
    stateManager.subscribe((state) => {
      this.currentState = state
      this.render()
    })
  }

  private async handleAddTodo(): Promise<void> {
    const todoInput = document.getElementById('todoInput') as HTMLInputElement
    const prioritySelect = document.getElementById('prioritySelect') as HTMLSelectElement
    const categoryInput = document.getElementById('categoryInput') as HTMLInputElement
    const dueDateInput = document.getElementById('dueDateInput') as HTMLInputElement

    const text = todoInput.value.trim()
    if (!text) {
      this.showMessage('请输入任务内容', 'error')
      return
    }

    const todo: TodoInput = {
      text,
      priority: prioritySelect.value as Priority,
      category: categoryInput.value.trim() || undefined,
      dueDate: dueDateInput.value || undefined
    }

    await stateManager.addTodo(todo)

    // 清空表单
    todoInput.value = ''
    categoryInput.value = ''
    dueDateInput.value = ''
    todoInput.focus()

    this.showMessage('任务添加成功！', 'success')
  }

  private handleSearch(query: string): void {
    stateManager.setFilter({ search: query })
  }

  private handleFilter(filter: string): void {
    stateManager.setFilter({ status: filter as any })
    
    // 更新按钮状态
    const filterBtns = document.querySelectorAll('.filter-btn')
    filterBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === filter)
    })
  }

  private handleSort(sortValue: string): void {
    const [field, direction] = sortValue.split('-')
    const sort: SortOptions = {
      field: field as any,
      direction: direction as 'asc' | 'desc'
    }
    stateManager.setSort(sort)
  }

  private async handleBatchComplete(): Promise<void> {
    await stateManager.batchUpdateTodos({ done: true })
    this.showMessage('批量完成成功！', 'success')
  }

  private async handleBatchDelete(): Promise<void> {
    if (confirm('确定要删除选中的任务吗？')) {
      await stateManager.batchDeleteTodos()
      this.showMessage('批量删除成功！', 'success')
    }
  }

  private async handleExport(): Promise<void> {
    try {
      const format = confirm('选择导出格式：\n确定 = JSON\n取消 = CSV') ? 'json' : 'csv'
      await stateManager.exportTodos(format)
      this.showMessage('导出成功！', 'success')
    } catch (error) {
      this.showMessage('导出失败', 'error')
    }
  }

  private async handleImport(file: File): Promise<void> {
    try {
      const result = await stateManager.importTodos(file)
      this.showMessage(`导入成功：${result.success}个，失败：${result.failed}个`, 'success')
    } catch (error) {
      this.showMessage('导入失败', 'error')
    }
  }

  private render(): void {
    this.renderHeader()
    this.renderStats()
    this.renderTodoList()
    this.renderBatchActions()
    this.renderError()
  }

  private renderHeader(): void {
    const user = this.currentState.currentUser
    const headerUser = document.getElementById('headerUser')
    if (headerUser && user) {
      headerUser.innerHTML = `
        <div class="user-info">
          <img src="${user.avatar || 'https://via.placeholder.com/32'}" alt="${user.name}" class="user-avatar">
          <span class="user-name">${user.name}</span>
        </div>
      `
    }
  }

  private renderStats(): void {
    const statsText = document.getElementById('statsText')
    if (statsText && this.currentState.stats) {
      const stats = this.currentState.stats
      statsText.textContent = `总任务数: ${stats.total} | 已完成: ${stats.done} | 待完成: ${stats.pending} | 完成率: ${stats.completionRate}%`
    }
  }

  private renderTodoList(): void {
    const todoList = document.getElementById('todoList')
    if (!todoList) return

    if (this.currentState.loading) {
      todoList.innerHTML = '<div class="loading">加载中...</div>'
      return
    }

    const filteredTodos = stateManager.getFilteredTodos()

    if (filteredTodos.length === 0) {
      this.renderEmptyState(todoList)
    } else {
      this.renderTodoItems(todoList, filteredTodos)
    }
  }

  private renderEmptyState(container: HTMLElement): void {
    let message = '暂无任务'

    if (this.currentState.filter.search) {
      message = `未找到包含 "${this.currentState.filter.search}" 的任务`
    } else if (this.currentState.filter.status === 'done') {
      message = '暂无已完成的任务'
    } else if (this.currentState.filter.status === 'pending') {
      message = '暂无待完成的任务'
    }

    container.innerHTML = `
      <div class="empty-state">
        <h3>📝 ${message}</h3>
        <p>开始添加你的第一个任务吧！</p>
      </div>
    `
  }

  private renderTodoItems(container: HTMLElement, todos: Todo[]): void {
    container.innerHTML = todos.map(todo => this.renderTodoItem(todo)).join('')
    this.bindTodoItemEvents()
  }

  private renderTodoItem(todo: Todo): string {
    const priorityEmoji = this.getPriorityEmoji(todo.priority)
    const date = new Date(todo.createdAt).toLocaleDateString()
    const isOverdue = this.isTodoOverdue(todo)
    const isSelected = this.currentState.selectedTodos.includes(todo.id)
    
    return `
      <li class="todo-item ${todo.done ? 'done' : ''} ${isOverdue ? 'overdue' : ''} ${isSelected ? 'selected' : ''}" data-id="${todo.id}">
        <input 
          type="checkbox" 
          class="todo-select" 
          ${isSelected ? 'checked' : ''}
        >
        <input 
          type="checkbox" 
          class="todo-checkbox" 
          ${todo.done ? 'checked' : ''}
        >
        <div class="todo-content">
          <span class="todo-priority">${priorityEmoji}</span>
          <span class="todo-text">${this.escapeHtml(todo.text)}</span>
          <span class="todo-date">${date}</span>
          ${todo.category ? `<span class="todo-category">${todo.category}</span>` : ''}
          ${todo.dueDate ? `<span class="todo-due-date ${isOverdue ? 'overdue' : ''}">${new Date(todo.dueDate).toLocaleDateString()}</span>` : ''}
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

  private bindTodoItemEvents(): void {
    // 选择复选框
    const selectCheckboxes = document.querySelectorAll('.todo-select')
    selectCheckboxes.forEach(checkbox => {
      checkbox.addEventListener('change', (e) => {
        const target = e.target as HTMLInputElement
        const todoItem = target.closest('.todo-item') as HTMLElement
        const id = parseInt(todoItem.dataset.id!)

        if (target.checked) {
          stateManager.addSelectedTodo(id)
        } else {
          stateManager.removeSelectedTodo(id)
        }
      })
    })

    // 完成复选框
    const doneCheckboxes = document.querySelectorAll('.todo-checkbox')
    doneCheckboxes.forEach(checkbox => {
      checkbox.addEventListener('change', (e) => {
        const target = e.target as HTMLInputElement
        const todoItem = target.closest('.todo-item') as HTMLElement
        const id = parseInt(todoItem.dataset.id!)
        stateManager.toggleTodo(id)
      })
    })

    // 任务项点击
    const todoItems = document.querySelectorAll('.todo-item')
    todoItems.forEach(item => {
      item.addEventListener('click', (e) => {
        const target = e.target as HTMLElement
        if (target.tagName === 'BUTTON' || target.type === 'checkbox') {
          return
        }

        const id = parseInt(item.dataset.id!)
        stateManager.toggleTodo(id)
      })
    })
  }

  private renderBatchActions(): void {
    const batchActions = document.getElementById('batchActions')
    if (!batchActions) return

    const selectedCount = this.currentState.selectedTodos.length
    
    if (selectedCount > 0) {
      batchActions.style.display = 'flex'
      batchActions.innerHTML = `
        <span class="selected-count">已选择 ${selectedCount} 个任务</span>
        <button id="batchComplete" class="batch-btn complete-btn">批量完成</button>
        <button id="batchDelete" class="batch-btn delete-btn">批量删除</button>
      `
    } else {
      batchActions.style.display = 'none'
    }
  }

  private renderError(): void {
    const errorContainer = document.getElementById('errorContainer')
    if (!errorContainer) return

    if (this.currentState.error) {
      errorContainer.style.display = 'block'
      errorContainer.innerHTML = `
        <div class="error-message">
          <span>❌ ${this.currentState.error}</span>
          <button onclick="this.parentElement.parentElement.style.display='none'">×</button>
        </div>
      `
    } else {
      errorContainer.style.display = 'none'
    }
  }

  private getPriorityEmoji(priority: Priority): string {
    switch (priority) {
      case Priority.HIGH: return '🔴'
      case Priority.MEDIUM: return '🟡'
      case Priority.LOW: return '🟢'
      default: return '🟡'
    }
  }

  private isTodoOverdue(todo: Todo): boolean {
    if (!todo.dueDate || todo.done) return false
    return new Date(todo.dueDate) < new Date()
  }

  private escapeHtml(text: string): string {
    const div = document.createElement('div')
    div.textContent = text
    return div.innerHTML
  }

  private showMessage(message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info'): void {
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

    const colors = {
      success: '#28a745',
      error: '#dc3545',
      info: '#17a2b8',
      warning: '#ffc107'
    }
    messageEl.style.backgroundColor = colors[type]

    document.body.appendChild(messageEl)

    setTimeout(() => {
      messageEl.style.animation = 'slideOutRight 0.3s ease'
      setTimeout(() => {
        if (messageEl.parentNode) {
          messageEl.parentNode.removeChild(messageEl)
        }
      }, 300)
    }, 3000)
  }

  // 公共方法，供全局调用
  public async editTodo(id: number): Promise<void> {
    const todo = this.currentState.todos.find(t => t.id === id)
    if (!todo) return

    const newText = prompt('编辑任务:', todo.text)
    if (newText !== null && newText.trim() !== '') {
      await stateManager.updateTodo(id, { text: newText.trim() })
      this.showMessage('任务编辑成功！', 'success')
    }
  }

  public async deleteTodo(id: number): Promise<void> {
    if (confirm('确定要删除这个任务吗？')) {
      await stateManager.deleteTodo(id)
      this.showMessage('任务已删除', 'info')
    }
  }

  public async exportTodos(format: 'json' | 'csv' = 'json'): Promise<void> {
    try {
      const { todoApiService } = await import('@/api/todoApi')
      await todoApiService.exportTodos(format)
      this.showMessage('导出成功！', 'success')
    } catch (error) {
      this.showMessage('导出失败', 'error')
    }
  }

  public async importTodos(file: File): Promise<void> {
    try {
      const { todoApiService } = await import('@/api/todoApi')
      const result = await todoApiService.importTodos(file)
      this.showMessage(`导入成功：${result.success}个，失败：${result.failed}个`, 'success')
      await stateManager.loadTodos()
    } catch (error) {
      this.showMessage('导入失败', 'error')
    }
  }
} 