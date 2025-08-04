// 错误边界类
export class ErrorBoundary {
  private static errorContainer: HTMLElement | null = null

  static catchError(error: Error): void {
    console.error('捕获到错误:', error)
    
    // 发送错误到监控服务
    this.reportError(error)
    
    // 显示用户友好的错误信息
    this.showErrorUI(error)
  }

  private static reportError(error: Error): void {
    // 避免在错误上报时再次出错
    try {
      // 发送到错误监控服务
      fetch('/api/errors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: error.message,
          stack: error.stack,
          timestamp: new Date().toISOString(),
          userAgent: navigator.userAgent,
          url: window.location.href
        })
      }).catch(() => {
        // 静默处理上报失败，避免无限循环
      })
    } catch (reportError) {
      // 静默处理上报错误
      console.warn('错误上报失败:', reportError)
    }
  }

  private static showErrorUI(error: Error): void {
    // 移除现有的错误容器
    if (this.errorContainer) {
      this.errorContainer.remove()
    }

    this.errorContainer = document.createElement('div')
    this.errorContainer.className = 'error-boundary'
    this.errorContainer.innerHTML = `
      <div class="error-content">
        <h3>😔 出现了一些问题</h3>
        <p>我们正在努力修复这个问题，请稍后再试。</p>
        <div class="error-actions">
          <button class="btn btn-primary" onclick="location.reload()">刷新页面</button>
          <button class="btn btn-secondary" onclick="this.parentElement.parentElement.parentElement.remove()">关闭</button>
        </div>
        ${process.env.NODE_ENV === 'development' ? `
          <details class="error-details">
            <summary>错误详情</summary>
            <pre>${error.message}\n\n${error.stack}</pre>
          </details>
        ` : ''}
      </div>
    `
    
    document.body.appendChild(this.errorContainer)
  }

  static clearError(): void {
    if (this.errorContainer) {
      this.errorContainer.remove()
      this.errorContainer = null
    }
  }
} 