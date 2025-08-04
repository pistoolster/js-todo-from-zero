import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'
import { ApiError, ApiResponse } from '@/types/todo'

// 创建axios实例
const apiClient: AxiosInstance = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
apiClient.interceptors.request.use(
  (config: AxiosRequestConfig) => {
    // 添加认证token
    const token = localStorage.getItem('token')
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // 添加请求时间戳
    if (config.params) {
      config.params._t = Date.now()
    }

    console.log(`🚀 API请求: ${config.method?.toUpperCase()} ${config.url}`)
    return config
  },
  (error) => {
    console.error('❌ 请求拦截器错误:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    console.log(`✅ API响应: ${response.status} ${response.config.url}`)
    return response.data
  },
  (error) => {
    console.error('❌ API错误:', error.response?.status, error.response?.data)
    
    // 处理特定错误
    if (error.response?.status === 401) {
      // 未授权，清除token并跳转到登录页
      localStorage.removeItem('token')
      window.location.href = '/login'
    } else if (error.response?.status === 403) {
      // 禁止访问
      console.error('没有权限访问此资源')
    } else if (error.response?.status === 404) {
      // 资源不存在
      console.error('请求的资源不存在')
    } else if (error.response?.status >= 500) {
      // 服务器错误
      console.error('服务器内部错误')
    }

    // 创建统一的错误对象
    const apiError: ApiError = {
      message: error.response?.data?.message || error.message || '网络错误',
      status: error.response?.status || 0,
      code: error.response?.data?.code,
      details: error.response?.data
    }

    return Promise.reject(apiError)
  }
)

// 重试机制
export async function fetchWithRetry<T>(
  requestFn: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<T> {
  let lastError: any

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await requestFn()
    } catch (error) {
      lastError = error
      
      // 如果是最后一次尝试，直接抛出错误
      if (attempt === maxRetries) {
        throw error
      }

      // 如果不是网络错误，不重试
      if (error.status && error.status >= 400 && error.status < 500) {
        throw error
      }

      console.log(`🔄 请求失败，${delay}ms后重试 (${attempt}/${maxRetries})`)
      await new Promise(resolve => setTimeout(resolve, delay))
      
      // 指数退避
      delay *= 2
    }
  }

  throw lastError
}

// 缓存管理器
class CacheManager {
  private cache = new Map<string, { data: any; timestamp: number; ttl: number }>()

  set(key: string, data: any, ttl: number = 5 * 60 * 1000): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
      ttl
    })
  }

  get(key: string): any | null {
    const item = this.cache.get(key)
    if (!item) return null

    if (Date.now() - item.timestamp > item.ttl) {
      this.cache.delete(key)
      return null
    }

    return item.data
  }

  clear(): void {
    this.cache.clear()
  }

  delete(key: string): boolean {
    return this.cache.delete(key)
  }
}

// 全局缓存实例
export const cacheManager = new CacheManager()

// 带缓存的请求函数
export async function fetchWithCache<T>(
  key: string,
  requestFn: () => Promise<T>,
  ttl: number = 5 * 60 * 1000
): Promise<T> {
  // 尝试从缓存获取
  const cached = cacheManager.get(key)
  if (cached) {
    console.log(`📦 从缓存获取: ${key}`)
    return cached
  }

  // 发起请求
  const data = await requestFn()
  
  // 存入缓存
  cacheManager.set(key, data, ttl)
  console.log(`💾 存入缓存: ${key}`)
  
  return data
}

// 导出API客户端
export default apiClient

// 导出类型
export type { AxiosInstance, AxiosRequestConfig, AxiosResponse } 