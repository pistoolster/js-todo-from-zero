// 错误类型枚举
export enum ErrorType {
  VALIDATION = 'VALIDATION',
  STORAGE = 'STORAGE',
  NETWORK = 'NETWORK',
  UNKNOWN = 'UNKNOWN'
}

// 自定义错误类
export class TodoError extends Error {
  public readonly type: ErrorType;
  public readonly code: string;
  public readonly details?: any;

  constructor(
    message: string,
    type: ErrorType = ErrorType.UNKNOWN,
    code: string = 'UNKNOWN_ERROR',
    details?: any
  ) {
    super(message);
    this.name = 'TodoError';
    this.type = type;
    this.code = code;
    this.details = details;
  }
}

// 错误处理器
export class ErrorHandler {
  private static instance: ErrorHandler;
  private errorListeners: Array<(error: TodoError) => void> = [];

  private constructor() {}

  static getInstance(): ErrorHandler {
    if (!ErrorHandler.instance) {
      ErrorHandler.instance = new ErrorHandler();
    }
    return ErrorHandler.instance;
  }

  /**
   * 处理错误
   */
  handleError(error: Error | TodoError, context?: string): void {
    const todoError = error instanceof TodoError ? error : new TodoError(
      error.message,
      ErrorType.UNKNOWN,
      'UNKNOWN_ERROR',
      { originalError: error, context }
    );

    // 记录错误
    this.logError(todoError);

    // 通知监听器
    this.notifyListeners(todoError);

    // 显示用户友好的错误消息
    this.showUserMessage(todoError);
  }

  /**
   * 添加错误监听器
   */
  addErrorListener(listener: (error: TodoError) => void): void {
    this.errorListeners.push(listener);
  }

  /**
   * 移除错误监听器
   */
  removeErrorListener(listener: (error: TodoError) => void): void {
    const index = this.errorListeners.indexOf(listener);
    if (index > -1) {
      this.errorListeners.splice(index, 1);
    }
  }

  /**
   * 创建验证错误
   */
  static createValidationError(message: string, field?: string): TodoError {
    return new TodoError(
      message,
      ErrorType.VALIDATION,
      'VALIDATION_ERROR',
      { field }
    );
  }

  /**
   * 创建存储错误
   */
  static createStorageError(message: string, operation?: string): TodoError {
    return new TodoError(
      message,
      ErrorType.STORAGE,
      'STORAGE_ERROR',
      { operation }
    );
  }

  /**
   * 创建网络错误
   */
  static createNetworkError(message: string, url?: string): TodoError {
    return new TodoError(
      message,
      ErrorType.NETWORK,
      'NETWORK_ERROR',
      { url }
    );
  }

  /**
   * 安全执行函数
   */
  static async safeExecute<T>(
    fn: () => Promise<T> | T,
    context?: string
  ): Promise<T | null> {
    try {
      return await fn();
    } catch (error) {
      ErrorHandler.getInstance().handleError(error as Error, context);
      return null;
    }
  }

  private logError(error: TodoError): void {
    console.error('Todo应用错误:', {
      type: error.type,
      code: error.code,
      message: error.message,
      details: error.details,
      stack: error.stack
    });
  }

  private notifyListeners(error: TodoError): void {
    this.errorListeners.forEach(listener => {
      try {
        listener(error);
      } catch (listenerError) {
        console.error('错误监听器执行失败:', listenerError);
      }
    });
  }

  private showUserMessage(error: TodoError): void {
    // 根据错误类型显示不同的用户消息
    let userMessage = '操作失败，请重试';
    
    switch (error.type) {
      case ErrorType.VALIDATION:
        userMessage = `输入验证失败: ${error.message}`;
        break;
      case ErrorType.STORAGE:
        userMessage = '数据保存失败，请检查浏览器存储权限';
        break;
      case ErrorType.NETWORK:
        userMessage = '网络连接失败，请检查网络设置';
        break;
      default:
        userMessage = error.message || '发生未知错误';
    }

    // 显示错误消息（这里可以集成到现有的消息系统）
    this.showNotification(userMessage, 'error');
  }

  private showNotification(message: string, type: 'error' | 'warning' | 'info'): void {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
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
      background-color: ${type === 'error' ? '#dc3545' : type === 'warning' ? '#ffc107' : '#17a2b8'};
    `;

    document.body.appendChild(notification);

    // 3秒后自动移除
    setTimeout(() => {
      notification.style.animation = 'slideOutRight 0.3s ease';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  }
} 