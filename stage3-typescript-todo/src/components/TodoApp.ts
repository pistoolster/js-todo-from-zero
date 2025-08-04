import { TodoService } from '@/services/todoService'
import { Todo, Priority, FilterOptions, SortOptions } from '@/types/todo'
import { LocalStorage, StorageSettings } from '@/utils/storage'

// Todo应用主类
export class TodoApp {
  private todoService: TodoService
  private settings: StorageSettings
  private currentFilter: FilterOptions = { status: 'all' }
  private currentSort: SortOptions = { field: 'createdAt', direction: 'desc' }

  // DOM元素
  private todoInput!: HTMLInputElement
  private prioritySelect!: HTMLSelectElement
  private categoryInput!: HTMLInputElement
  private dueDateInput!: HTMLInputElement
  private addTodoForm!: HTMLFormElement
  private todoList!: HTMLUListElement
  private statsText!: HTMLSpanElement
  private searchInput!: HTMLInputElement
  private filterBtns!: NodeListOf<HTMLButtonElement>
  private sortSelect!: HTMLSelectElement

  constructor() {
    this.todoService = new TodoService()
    this.settings = LocalStorage.loadSettings()
    this.init()
  }

  private init(): void {
    this.loadDOMElements()
    this.bindEvents()
    this.applySettings()
    this.render()
  }

  private loadDOMElements(): void {
    this.todoInput = document.getElementById('todoInput') as HTMLInputElement
    this.prioritySelect = document.getElementById('prioritySelect') as HTMLSelectElement
    this.categoryInput = document.getElementById('categoryInput') as HTMLInputElement
    this.dueDateInput = document.getElementById('dueDateInput') as HTMLInputElement
    this.addTodoForm = document.getElementById('addTodoForm') as HTMLFormElement
    this.todoList = document.getElementById('todoList') as HTMLUListElement
    this.statsText = document.getElementById('statsText') as HTMLSpanElement
    this.searchInput = document.getElementById('searchInput') as HTMLInputElement
    this.filterBtns = document.querySelectorAll('.filter-btn')
    this.sortSelect = document.getElementById('sortSelect') as HTMLSelectElement
  }

  private bindEvents(): void {
    // 添加任务表单提交
    this.addTodoForm.addEventListener('submit', (e) => {
      e.preventDefault()
      this.addTodo()
    })

    // 搜索功能
    this.searchInput.addEventListener('input', (e) => {
      const target = e.target as HTMLInputElement
      this.currentFilter.search = target.value.trim()
      this.render()
    })

    // 过滤按钮
    this.filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const target = e.target as HTMLButtonElement
        this.setFilter(target.dataset.filter as any)
      })
    })

    // 排序选择
    this.sortSelect.addEventListener('change', (e) => {
      const target = e.target as HTMLSelectElement
      const [field, direction] = target.value.split('-')
      this.currentSort = { field: field as any, direction: direction as 'asc' | 'desc' }
      this.render()
    })

    // 回车键添加任务
    this.todoInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        this.addTodo()
      }
    })
  }

  private addTodo(): void {
    const text = this.todoInput.value.trim()
    const priority = this.prioritySelect.value as Priority
    const category = this.categoryInput.value.trim() || undefined
    const dueDate = this.dueDateInput.value || undefined

    if (!text) {
      this.showMessage('请输入任务内容', 'error')
      return
    }

    const todo = this.todoService.addTodo(text, priority, category, dueDate)
    this.render()

    // 清空表单
    this.todoInput.value = ''
    this.categoryInput.value = ''
    this.dueDateInput.value = ''
    this.todoInput.focus()

    this.showMessage('任务添加成功！', 'success')
  }

  private deleteTodoItem(id: number): void {
    if (this.todoService.deleteTodo(id)) {
      this.render()
      this.showMessage('任务已删除', 'info')
    }
  }

  private toggleTodo(id: number): void {
    const todo = this.todoService.toggleTodo(id)
    if (todo) {
      this.render()
      const status = todo.done ? '完成' : '未完成'
      this.showMessage(`任务状态已切换: ${todo.text} (${status})`, 'info')
    }
  }

  private editTodoItem(id: number): void {
    const todo = this.todoService.getAllTodos().find(t => t.id === id)
    if (!todo) return

    const newText = prompt('编辑任务:', todo.text)
    if (newText !== null && newText.trim() !== '') {
      this.todoService.updateTodo(id, { text: newText.trim() })
      this.render()
      this.showMessage('任务编辑成功！', 'success')
    }
  }

  private setFilter(filter: string): void {
    this.currentFilter.status = filter as any

    // 更新按钮状态
    this.filterBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === filter)
    })

    this.render()
  }

  public render(): void {
    const filteredTodos = this.todoService.getFilteredTodos(this.currentFilter, this.currentSort)
    
    if (filteredTodos.length === 0) {
      this.renderEmptyState()
    } else {
      this.renderTodoList(filteredTodos)
    }

    this.updateStats()
  }

  private renderEmptyState(): void {
    let message = '暂无任务'

    if (this.currentFilter.search) {
      message = `未找到包含 "${this.currentFilter.search}" 的任务`
    } else if (this.currentFilter.status === 'done') {
      message = '暂无已完成的任务'
    } else if (this.currentFilter.status === 'pending') {
      message = '暂无待完成的任务'
    }

    this.todoList.innerHTML = `
      <div class="empty-state">
        <h3>📝 ${message}</h3>
        <p>开始添加你的第一个任务吧！</p>
      </div>
    `
  }

  private renderTodoList(todos: Todo[]): void {
    this.todoList.innerHTML = todos.map(todo => this.renderTodoItem(todo)).join('')
    this.bindTodoItemEvents()
  }

  private renderTodoItem(todo: Todo): string {
    const priorityEmoji = this.getPriorityEmoji(todo.priority)
    const date = new Date(todo.createdAt).toLocaleDateString()
    const isOverdue = this.todoService.isTodoOverdue(todo)
    
    return `
      <li class="todo-item ${todo.done ? 'done' : ''} ${isOverdue ? 'overdue' : ''}" data-id="${todo.id}">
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
    // 复选框事件
    this.todoList.querySelectorAll('.todo-checkbox').forEach(checkbox => {
      checkbox.addEventListener('change', (e) => {
        const target = e.target as HTMLInputElement
        const todoItem = target.closest('.todo-item') as HTMLElement
        const id = parseInt(todoItem.dataset.id!)
        this.toggleTodo(id)
      })
    })

    // 任务项点击事件（除了按钮区域）
    this.todoList.querySelectorAll('.todo-item').forEach(item => {
      item.addEventListener('click', (e) => {
        // 如果点击的是按钮或复选框，不处理
        const target = e.target as HTMLElement
        if (target.tagName === 'BUTTON' || (target as HTMLInputElement).type === 'checkbox') {
          return
        }

        const id = parseInt((item as HTMLElement).dataset.id!)
        this.toggleTodo(id)
      })
    })
  }

  private updateStats(): void {
    const stats = this.todoService.getStats()
    this.statsText.textContent = `总任务数: ${stats.total} | 已完成: ${stats.done} | 待完成: ${stats.pending} | 完成率: ${stats.completionRate}%`
  }

  private getPriorityEmoji(priority: Priority): string {
    switch (priority) {
      case Priority.HIGH: return '🔴'
      case Priority.MEDIUM: return '🟡'
      case Priority.LOW: return '🟢'
      default: return '🟡'
    }
  }

  private applySettings(): void {
    // 应用主题设置
    document.body.className = this.settings.theme
  }

  private showMessage(message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info'): void {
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
    messageEl.style.backgroundColor = colors[type]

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

  private escapeHtml(text: string): string {
    const div = document.createElement('div')
    div.textContent = text
    return div.innerHTML
  }

  // 公共方法，供全局调用
  public editTodo(id: number): void {
    this.editTodoItem(id)
  }

  public deleteTodo(id: number): void {
    this.deleteTodoItem(id)
  }
} 