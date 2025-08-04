// WebSocket消息类型
export interface WebSocketMessage {
  type: string
  data: any
  timestamp: number
}

// WebSocket事件类型
export type WebSocketEventType = 'open' | 'message' | 'close' | 'error'

// WebSocket事件监听器
export type WebSocketEventListener = (event: any) => void

// WebSocket管理器
export class WebSocketManager {
  private ws: WebSocket | null = null
  private reconnectAttempts = 0
  private readonly maxReconnectAttempts = 5
  private readonly reconnectDelay = 1000 // 初始重连延迟
  private listeners = new Map<WebSocketEventType, WebSocketEventListener[]>()
  private messageHandlers = new Map<string, (data: any) => void>()
  private isConnecting = false
  private reconnectTimer: number | null = null

  constructor(private url: string = 'ws://localhost:3001/ws') {}

  /**
   * 连接WebSocket
   */
  connect(): void {
    if (this.isConnecting || this.ws?.readyState === WebSocket.OPEN) {
      return
    }

    this.isConnecting = true
    this.ws = new WebSocket(this.url)
    
    this.ws.onopen = (event) => {
      console.log('✅ WebSocket连接已建立')
      this.isConnecting = false
      this.reconnectAttempts = 0
      this.emit('open', event)
    }
    
    this.ws.onmessage = (event) => {
      try {
        const message: WebSocketMessage = JSON.parse(event.data)
        this.handleMessage(message)
        this.emit('message', event)
      } catch (error) {
        console.error('解析WebSocket消息失败:', error)
      }
    }
    
    this.ws.onclose = (event) => {
      console.log('❌ WebSocket连接已关闭')
      this.isConnecting = false
      this.emit('close', event)
      this.reconnect()
    }
    
    this.ws.onerror = (error) => {
      console.error('❌ WebSocket错误:', error)
      this.isConnecting = false
      this.emit('error', error)
    }
  }

  /**
   * 断开连接
   */
  disconnect(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer)
      this.reconnectTimer = null
    }

    if (this.ws) {
      this.ws.close()
      this.ws = null
    }

    this.isConnecting = false
    this.reconnectAttempts = 0
  }

  /**
   * 发送消息
   * @param type 消息类型
   * @param data 消息数据
   */
  send(type: string, data: any): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      const message: WebSocketMessage = {
        type,
        data,
        timestamp: Date.now()
      }
      this.ws.send(JSON.stringify(message))
    } else {
      console.warn('WebSocket未连接，无法发送消息')
    }
  }

  /**
   * 添加事件监听器
   * @param event 事件类型
   * @param listener 监听器函数
   */
  on(event: WebSocketEventType, listener: WebSocketEventListener): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, [])
    }
    this.listeners.get(event)!.push(listener)
  }

  /**
   * 移除事件监听器
   * @param event 事件类型
   * @param listener 监听器函数
   */
  off(event: WebSocketEventType, listener: WebSocketEventListener): void {
    const listeners = this.listeners.get(event)
    if (listeners) {
      const index = listeners.indexOf(listener)
      if (index > -1) {
        listeners.splice(index, 1)
      }
    }
  }

  /**
   * 添加消息处理器
   * @param type 消息类型
   * @param handler 处理函数
   */
  onMessage(type: string, handler: (data: any) => void): void {
    this.messageHandlers.set(type, handler)
  }

  /**
   * 获取连接状态
   */
  getState(): 'CONNECTING' | 'OPEN' | 'CLOSING' | 'CLOSED' {
    if (!this.ws) return 'CLOSED'
    
    switch (this.ws.readyState) {
      case WebSocket.CONNECTING:
        return 'CONNECTING'
      case WebSocket.OPEN:
        return 'OPEN'
      case WebSocket.CLOSING:
        return 'CLOSING'
      case WebSocket.CLOSED:
        return 'CLOSED'
      default:
        return 'CLOSED'
    }
  }

  /**
   * 是否已连接
   */
  isConnected(): boolean {
    return this.ws?.readyState === WebSocket.OPEN
  }

  /**
   * 重新连接
   */
  private reconnect(): void {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.error('达到最大重连次数，停止重连')
      return
    }

    this.reconnectAttempts++
    const delay = this.reconnectDelay * this.reconnectAttempts

    console.log(`🔄 ${delay}ms后尝试重新连接... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`)
    
    this.reconnectTimer = window.setTimeout(() => {
      this.connect()
    }, delay)
  }

  /**
   * 处理接收到的消息
   * @param message WebSocket消息
   */
  private handleMessage(message: WebSocketMessage): void {
    const handler = this.messageHandlers.get(message.type)
    if (handler) {
      try {
        handler(message.data)
      } catch (error) {
        console.error(`处理消息 ${message.type} 失败:`, error)
      }
    } else {
      console.warn(`未找到消息类型 ${message.type} 的处理器`)
    }
  }

  /**
   * 触发事件
   * @param event 事件类型
   * @param data 事件数据
   */
  private emit(event: WebSocketEventType, data: any): void {
    const listeners = this.listeners.get(event)
    if (listeners) {
      listeners.forEach(listener => {
        try {
          listener(data)
        } catch (error) {
          console.error(`事件监听器 ${event} 执行失败:`, error)
        }
      })
    }
  }
}

// 创建全局WebSocket管理器实例
export const wsManager = new WebSocketManager() 