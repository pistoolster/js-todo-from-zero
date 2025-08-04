import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TodoForm from '../TodoForm'
import { useTodoStore } from '@/stores/todoStore'

// Mock the store
jest.mock('@/stores/todoStore')

const mockUseTodoStore = useTodoStore as jest.MockedFunction<typeof useTodoStore>

describe('TodoForm', () => {
  const mockCreateTodo = jest.fn()

  beforeEach(() => {
    mockUseTodoStore.mockReturnValue({
      createTodo: mockCreateTodo,
    } as any)
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it('应该渲染表单元素', () => {
    render(<TodoForm />)
    
    expect(screen.getByPlaceholderText(/添加新任务/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /添加/i })).toBeInTheDocument()
  })

  it('应该能够输入任务文本', async () => {
    const user = userEvent.setup()
    render(<TodoForm />)
    
    const input = screen.getByPlaceholderText(/添加新任务/i)
    await user.type(input, '测试任务')
    
    expect(input).toHaveValue('测试任务')
  })

  it('应该能够提交新任务', async () => {
    const user = userEvent.setup()
    render(<TodoForm />)
    
    const input = screen.getByPlaceholderText(/添加新任务/i)
    const submitButton = screen.getByRole('button', { name: /添加/i })
    
    await user.type(input, '新任务')
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(mockCreateTodo).toHaveBeenCalledWith({
        text: '新任务',
        priority: 'medium',
      })
    })
  })

  it('不应该提交空任务', async () => {
    const user = userEvent.setup()
    render(<TodoForm />)
    
    const submitButton = screen.getByRole('button', { name: /添加/i })
    await user.click(submitButton)
    
    expect(mockCreateTodo).not.toHaveBeenCalled()
  })

  it('提交后应该清空输入框', async () => {
    const user = userEvent.setup()
    render(<TodoForm />)
    
    const input = screen.getByPlaceholderText(/添加新任务/i)
    const submitButton = screen.getByRole('button', { name: /添加/i })
    
    await user.type(input, '测试任务')
    await user.click(submitButton)
    
    await waitFor(() => {
      expect(input).toHaveValue('')
    })
  })
}) 