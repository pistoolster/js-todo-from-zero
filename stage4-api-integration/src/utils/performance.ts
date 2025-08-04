// 性能监控工具
export class PerformanceMonitor {
  private static metrics: Map<string, number[]> = new Map()

  /**
   * 开始性能计时
   */
  static startTimer(name: string): void {
    if (!this.metrics.has(name)) {
      this.metrics.set(name, [])
    }
    
    const startTime = performance.now()
    ;(window as any)[`${name}_start`] = startTime
  }

  /**
   * 结束性能计时
   */
  static endTimer(name: string): number {
    const startTime = (window as any)[`${name}_start`]
    if (!startTime) {
      console.warn(`未找到计时器: ${name}`)
      return 0
    }

    const endTime = performance.now()
    const duration = endTime - startTime
    
    const metrics = this.metrics.get(name) || []
    metrics.push(duration)
    this.metrics.set(name, metrics)

    // 清理临时变量
    delete (window as any)[`${name}_start`]

    console.log(`⏱️ ${name}: ${duration.toFixed(2)}ms`)
    return duration
  }

  /**
   * 获取性能统计
   */
  static getStats(name: string): {
    count: number
    avg: number
    min: number
    max: number
    total: number
  } | null {
    const metrics = this.metrics.get(name)
    if (!metrics || metrics.length === 0) {
      return null
    }

    const total = metrics.reduce((sum, time) => sum + time, 0)
    const avg = total / metrics.length
    const min = Math.min(...metrics)
    const max = Math.max(...metrics)

    return {
      count: metrics.length,
      avg: Number(avg.toFixed(2)),
      min: Number(min.toFixed(2)),
      max: Number(max.toFixed(2)),
      total: Number(total.toFixed(2))
    }
  }

  /**
   * 清除性能数据
   */
  static clearMetrics(name?: string): void {
    if (name) {
      this.metrics.delete(name)
    } else {
      this.metrics.clear()
    }
  }

  /**
   * 获取所有性能数据
   */
  static getAllStats(): Record<string, any> {
    const stats: Record<string, any> = {}
    
    for (const [name] of this.metrics) {
      stats[name] = this.getStats(name)
    }
    
    return stats
  }
}

// 性能装饰器
export function measurePerformance(name?: string) {
  return function (target: any, propertyName: string, descriptor: PropertyDescriptor) {
    const method = descriptor.value

    descriptor.value = async function (...args: any[]) {
      const timerName = name || `${target.constructor.name}.${propertyName}`
      
      PerformanceMonitor.startTimer(timerName)
      try {
        const result = await method.apply(this, args)
        PerformanceMonitor.endTimer(timerName)
        return result
      } catch (error) {
        PerformanceMonitor.endTimer(timerName)
        throw error
      }
    }
  }
} 