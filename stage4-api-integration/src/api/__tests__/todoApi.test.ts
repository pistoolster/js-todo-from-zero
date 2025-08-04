import { TodoApiService } from '../todoApi'
import { Todo, TodoInput, Priority } from '@/types/todo'

// Mock axios
jest.mock('axios', () => ({
  create: jest.fn(() => ({
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
    interceptors: {
      request: { use: jest.fn() },
      response: { use: jest.fn() }
    }
  }))
}))

describe('TodoApiService', () => {
  let todoApiService: TodoApiService
  let mockAxios: any

  beforeEach(() => {
    jest.clearAllMocks()
    todoApiService = new TodoApiService()
    mockAxios = require('axios').create()
  })

  describe('getTodos', () => {
    it('应该获取所有任务', async () => {
      const mockTodos: Todo[] = [
        {
          id: 1,
          text: '测试任务',
          done: false,
          priority: Priority.MEDIUM,
          createdAt: '2024-01-01T00:00:00.000Z',
          userId: 1
        }
      ]

      mockAxios.get.mockResolvedValue(mockTodos)

      const result = await todoApiService.getTodos()

      expect(mockAxios.get).toHaveBeenCalledWith('/todos')
      expect(result).toEqual(mockTodos)
    })

    it('应该处理过滤参数', async () => {
      const filter = { status: 'pending', priority: Priority.HIGH }
      
      await todoApiService.getTodos(filter)

      expect(mockAxios.get).toHaveBeenCalledWith('/todos?status=pending&priority=high')
    })
  })

  describe('createTodo', () => {
    it('应该创建新任务', async () => {
      const todoInput: TodoInput = {
        text: '新任务',
        priority: Priority.HIGH
      }

      const mockCreatedTodo: Todo = {
        id: 1,
        text: '新任务',
        done: false,
        priority: Priority.HIGH,
        createdAt: '2024-01-01T00:00:00.000Z',
        userId: 1
      }

      mockAxios.post.mockResolvedValue(mockCreatedTodo)

      const result = await todoApiService.createTodo(todoInput)

      expect(mockAxios.post).toHaveBeenCalledWith('/todos', todoInput)
      expect(result).toEqual(mockCreatedTodo)
    })
  })

  describe('updateTodo', () => {
    it('应该更新任务', async () => {
      const updates = { done: true }
      const mockUpdatedTodo: Todo = {
        id: 1,
        text: '测试任务',
        done: true,
        priority: Priority.MEDIUM,
        createdAt: '2024-01-01T00:00:00.000Z',
        userId: 1
      }

      mockAxios.put.mockResolvedValue(mockUpdatedTodo)

      const result = await todoApiService.updateTodo(1, updates)

      expect(mockAxios.put).toHaveBeenCalledWith('/todos/1', updates)
      expect(result).toEqual(mockUpdatedTodo)
    })
  })

  describe('deleteTodo', () => {
    it('应该删除任务', async () => {
      mockAxios.delete.mockResolvedValue(undefined)

      await todoApiService.deleteTodo(1)

      expect(mockAxios.delete).toHaveBeenCalledWith('/todos/1')
    })
  })

  describe('toggleTodo', () => {
    it('应该切换任务状态', async () => {
      const mockTodo: Todo = {
        id: 1,
        text: '测试任务',
        done: false,
        priority: Priority.MEDIUM,
        createdAt: '2024-01-01T00:00:00.000Z',
        userId: 1
      }

      const mockUpdatedTodo: Todo = { ...mockTodo, done: true }

      mockAxios.get.mockResolvedValue(mockTodo)
      mockAxios.put.mockResolvedValue(mockUpdatedTodo)

      const result = await todoApiService.toggleTodo(1)

      expect(mockAxios.get).toHaveBeenCalledWith('/todos/1')
      expect(mockAxios.put).toHaveBeenCalledWith('/todos/1', { done: true })
      expect(result).toEqual(mockUpdatedTodo)
    })
  })
}) 