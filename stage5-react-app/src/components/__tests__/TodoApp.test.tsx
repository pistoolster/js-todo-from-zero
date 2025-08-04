import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from 'react-query'
import { BrowserRouter } from 'react-router-dom'
import TodoApp from '../TodoApp'
import { useTodoStore } from '@/stores/todoStore'

// Mock the store
jest.mock('@/stores/todoStore')

const mockUseTodoStore = useTodoStore as jest.MockedFunction<typeof useTodoStore>

const createTestQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: { retry: false },
    mutations: { retry: false },
  },
})

const renderWithProviders = (component: React.ReactElement) => {
  const queryClient = createTestQueryClient()
  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        {component}
      </BrowserRouter>
    </QueryClientProvider>
  )
}

describe('TodoApp', () => {
  beforeEach(() => {
    mockUseTodoStore.mockReturnValue({
      todos: [],
      stats: null,
      loading: false,
      error: null,
      filters: {},
      sort: { field: 'createdAt', direction: 'desc' },
      selectedTodos: [],
      setTodos: jest.fn(),
      setStats: jest.fn(),
      setLoading: jest.fn(),
      setError: jest.fn(),
      setFilters: jest.fn(),
      setSort: jest.fn(),
      setSelectedTodos: jest.fn(),
      fetchTodos: jest.fn(),
      fetchStats: jest.fn(),
      createTodo: jest.fn(),
      updateTodo: jest.fn(),
      deleteTodo: jest.fn(),
      deleteTodos: jest.fn(),
      updateTodos: jest.fn(),
      getFilteredTodos: jest.fn(() => []),
      getTodoById: jest.fn(),
      toggleTodoSelection: jest.fn(),
      selectAllTodos: jest.fn(),
      clearSelection: jest.fn(),
    })
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it('应该渲染应用标题', () => {
    renderWithProviders(<TodoApp />)
    expect(screen.getByText(/Todo 应用/i)).toBeInTheDocument()
  })

  it('应该显示加载状态', () => {
    mockUseTodoStore.mockReturnValue({
      ...mockUseTodoStore(),
      loading: true,
    })

    renderWithProviders(<TodoApp />)
    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument()
  })

  it('应该显示错误信息', () => {
    const errorMessage = '获取数据失败'
    mockUseTodoStore.mockReturnValue({
      ...mockUseTodoStore(),
      error: errorMessage,
    })

    renderWithProviders(<TodoApp />)
    expect(screen.getByText(errorMessage)).toBeInTheDocument()
  })

  it('应该在组件挂载时获取数据', () => {
    const mockFetchTodos = jest.fn()
    const mockFetchStats = jest.fn()
    
    mockUseTodoStore.mockReturnValue({
      ...mockUseTodoStore(),
      fetchTodos: mockFetchTodos,
      fetchStats: mockFetchStats,
    })

    renderWithProviders(<TodoApp />)

    expect(mockFetchTodos).toHaveBeenCalledTimes(1)
    expect(mockFetchStats).toHaveBeenCalledTimes(1)
  })
}) 