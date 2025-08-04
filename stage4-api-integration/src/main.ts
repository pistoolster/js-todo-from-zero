import { TodoApp } from './components/TodoApp'
import { ErrorBoundary } from './utils/errorBoundary'
import './style.css'

// 全局错误处理
window.addEventListener('error', (event) => {
  console.error('全局错误:', event.error)
  ErrorBoundary.catchError(event.error)
})

window.addEventListener('unhandledrejection', (event) => {
  console.error('未处理的Promise拒绝:', event.reason)
  ErrorBoundary.catchError(new Error(event.reason))
})

// 应用初始化
function initApp() {
  try {
    const appElement = document.getElementById('app')
    if (!appElement) {
      throw new Error('找不到应用容器元素')
    }

    // 清除加载状态
    appElement.innerHTML = ''
    
    // 初始化Todo应用 - 构造函数会自动处理初始化
    new TodoApp()
    
    console.log('✅ 应用初始化成功')
  } catch (error) {
    console.error('❌ 应用初始化失败:', error)
    ErrorBoundary.catchError(error as Error)
  }
}

// 启动应用
document.addEventListener('DOMContentLoaded', initApp) 