// components/todo-item/todo-item.ts - 任务项组件

import { Todo } from '../../types/todo'

Component({
  properties: {
    todo: {
      type: Object,
      value: {} as Todo
    },
    showActions: {
      type: Boolean,
      value: false
    }
  },

  data: {
    showMenu: false
  },

  methods: {
    // 切换任务状态
    onToggle() {
      const { todo } = this.properties
      this.triggerEvent('toggle', { id: todo.id })
    },

    // 删除任务
    onDelete() {
      const { todo } = this.properties
      wx.showModal({
        title: '确认删除',
        content: '确定要删除这个任务吗？',
        confirmText: '删除',
        confirmColor: '#ff4444',
        success: (res) => {
          if (res.confirm) {
            this.triggerEvent('delete', { id: todo.id })
          }
        }
      })
    },

    // 编辑任务
    onEdit() {
      const { todo } = this.properties
      this.triggerEvent('edit', { id: todo.id })
    },

    // 查看详情
    onDetail() {
      const { todo } = this.properties
      this.triggerEvent('detail', { id: todo.id })
    },

    // 长按显示菜单
    onLongPress() {
      this.setData({ showMenu: true })
    },

    // 隐藏菜单
    onHideMenu() {
      this.setData({ showMenu: false })
    },

    // 分享任务
    onShare() {
      const { todo } = this.properties
      this.triggerEvent('share', { id: todo.id })
    },

    // 获取优先级颜色
    getPriorityColor(priority: string): string {
      switch (priority) {
        case 'high': return '#f5222d'
        case 'medium': return '#fa8c16'
        case 'low': return '#52c41a'
        default: return '#999'
      }
    },

    // 获取优先级文本
    getPriorityText(priority: string): string {
      switch (priority) {
        case 'high': return '高'
        case 'medium': return '中'
        case 'low': return '低'
        default: return ''
      }
    },

    // 格式化日期
    formatDate(date: Date | string): string {
      if (!date) return ''
      const d = new Date(date)
      const now = new Date()
      const diff = now.getTime() - d.getTime()
      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      
      if (days === 0) return '今天'
      if (days === 1) return '昨天'
      if (days < 7) return `${days}天前`
      
      return `${d.getMonth() + 1}月${d.getDate()}日`
    }
  }
}) 