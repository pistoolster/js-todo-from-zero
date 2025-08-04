import { TodoApp } from './components/TodoApp'
import { TodoService } from './services/todoService'
import { Priority } from './types/todo'

// 声明全局变量
declare global {
  interface Window {
    todoApp: TodoApp
  }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
  // 创建Todo应用实例
  const todoApp = new TodoApp()
  
  // 将实例挂载到全局，供HTML中的onclick调用
  window.todoApp = todoApp
  
  // 添加一些示例数据（如果为空）
  const todoService = new TodoService()
  if (todoService.getAllTodos().length === 0) {
    const sampleTodos = [
      {
        text: '学习TypeScript基础语法',
        priority: Priority.HIGH,
        category: '学习',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      },
      {
        text: '完成TypeScript Todo应用',
        priority: Priority.HIGH,
        category: '项目',
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      },
      {
        text: '学习ES6+新特性',
        priority: Priority.MEDIUM,
        category: '学习'
      },
      {
        text: '阅读TypeScript官方文档',
        priority: Priority.MEDIUM,
        category: '学习'
      },
      {
        text: '准备午餐',
        priority: Priority.LOW,
        category: '生活'
      }
    ]
    
    sampleTodos.forEach(todo => {
      todoService.addTodo(todo.text, todo.priority, todo.category, todo.dueDate)
    })
    
    // 重新渲染
    todoApp.render()
  }
  
  console.log('🚀 TypeScript Todo应用已启动！')
  console.log('📚 学习要点：')
  console.log('- TypeScript类型系统')
  console.log('- 接口和枚举定义')
  console.log('- 泛型和高级类型')
  console.log('- 模块化开发')
  console.log('- 现代JavaScript特性')
}) 