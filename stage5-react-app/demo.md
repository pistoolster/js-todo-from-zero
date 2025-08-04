# 🎯 React现代化Todo应用演示

## 📋 功能演示

### 1. 现代化技术栈
- ✅ **React 18**: 使用最新的React特性和Hooks
- ✅ **TypeScript**: 完整的类型安全和开发体验
- ✅ **Zustand**: 轻量级状态管理
- ✅ **React Query**: 智能数据获取和缓存
- ✅ **React Hook Form**: 高性能表单处理
- ✅ **Tailwind CSS**: 实用优先的CSS框架
- ✅ **Vite**: 快速开发和构建工具

### 2. 核心功能
- 🎨 **现代化UI**: 响应式设计和美观的界面
- 📝 **任务管理**: 创建、编辑、删除、完成任务
- 🔍 **搜索过滤**: 实时搜索和多条件过滤
- 📊 **数据统计**: 任务完成率和优先级分布
- 🏷️ **标签系统**: 支持任务标签和分类
- 📅 **日期管理**: 截止日期和提醒功能
- 🎯 **优先级**: 高、中、低优先级管理

### 3. 高级特性
- ⚡ **性能优化**: React.memo、useMemo、useCallback
- 🔄 **状态持久化**: 自动保存用户偏好设置
- 🎨 **主题系统**: 支持深色模式（可扩展）
- 📱 **响应式设计**: 适配各种屏幕尺寸
- 🔔 **通知系统**: 操作反馈和错误提示
- 🧪 **单元测试**: 完整的测试覆盖

## 🚀 快速体验

### 启动应用
```bash
# 进入项目目录
cd stage5-react-app

# 快速启动
./start.sh

# 或手动启动
npm install
npm run dev
```

### 访问地址
- 📱 **前端应用**: http://localhost:3000
- 🌐 **API服务器**: http://localhost:3001 (需要单独启动)

## 📖 学习要点

### 1. React Hooks使用
```typescript
// 状态管理
const [todos, setTodos] = useState<Todo[]>([])
const [loading, setLoading] = useState(false)

// 副作用处理
useEffect(() => {
  fetchTodos()
}, [fetchTodos])

// 自定义Hook
const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(false)
  
  const fetchTodos = useCallback(async () => {
    setLoading(true)
    try {
      const data = await todoApi.getTodos()
      setTodos(data)
    } catch (error) {
      console.error('获取任务失败:', error)
    } finally {
      setLoading(false)
    }
  }, [])
  
  return { todos, loading, fetchTodos }
}
```

### 2. TypeScript类型系统
```typescript
// 组件Props类型
interface TodoItemProps {
  todo: Todo
  onUpdate: (id: number, updates: TodoUpdate) => void
  onDelete: (id: number) => void
}

// 事件处理类型
const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  e.preventDefault()
  // 处理逻辑
}

// 泛型组件
const ListItem = <T extends { id: number }>({ 
  items, 
  renderItem 
}: {
  items: T[]
  renderItem: (item: T) => React.ReactNode
}) => {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>{renderItem(item)}</li>
      ))}
    </ul>
  )
}
```

### 3. Zustand状态管理
```typescript
// 创建store
const useTodoStore = create<TodoState>((set, get) => ({
  todos: [],
  loading: false,
  error: null,
  
  // 异步操作
  fetchTodos: async () => {
    set({ loading: true })
    try {
      const todos = await todoApi.getTodos()
      set({ todos, loading: false })
    } catch (error) {
      set({ error: error.message, loading: false })
    }
  },
  
  // 同步操作
  addTodo: (todo) => {
    const { todos } = get()
    set({ todos: [todo, ...todos] })
  },
  
  // 计算属性
  getCompletedTodos: () => {
    const { todos } = get()
    return todos.filter(todo => todo.completed)
  }
}))
```

### 4. React Query数据获取
```typescript
// 查询数据
const { data: todos, isLoading, error } = useQuery({
  queryKey: ['todos', filters],
  queryFn: () => todoApi.getTodos(filters),
  staleTime: 5 * 60 * 1000, // 5分钟
  cacheTime: 10 * 60 * 1000, // 10分钟
})

// 修改数据
const mutation = useMutation({
  mutationFn: (todo: TodoInput) => todoApi.createTodo(todo),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['todos'] })
    toast.success('任务创建成功')
  },
  onError: (error) => {
    toast.error('创建失败: ' + error.message)
  }
})
```

### 5. React Hook Form
```typescript
const TodoForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<TodoInput>({
    defaultValues: {
      priority: 'medium'
    }
  })

  const onSubmit = async (data: TodoInput) => {
    try {
      await createTodo(data)
      reset()
      toast.success('任务创建成功')
    } catch (error) {
      toast.error('创建失败')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        {...register('text', { required: '请输入任务内容' })}
        placeholder="添加新任务..."
      />
      {errors.text && <span>{errors.text.message}</span>}
      
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? '添加中...' : '添加任务'}
      </button>
    </form>
  )
}
```

### 6. 性能优化
```typescript
// React.memo优化
const TodoItem = React.memo<TodoItemProps>(({ todo, onUpdate, onDelete }) => {
  return (
    <div className="todo-item">
      <span>{todo.text}</span>
      <button onClick={() => onUpdate(todo.id, { completed: !todo.completed })}>
        {todo.completed ? '✓' : '○'}
      </button>
      <button onClick={() => onDelete(todo.id)}>删除</button>
    </div>
  )
})

// useMemo优化
const sortedTodos = useMemo(() => {
  return todos.sort((a, b) => {
    if (sort.field === 'createdAt') {
      return sort.direction === 'asc' 
        ? new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    }
    return 0
  })
}, [todos, sort])

// useCallback优化
const handleDelete = useCallback((id: number) => {
  deleteTodo(id)
}, [deleteTodo])
```

## 🎯 练习任务

### 基础练习
1. **实现基础CRUD操作**
   - 创建、读取、更新、删除任务
   - 添加适当的错误处理

2. **添加表单验证**
   - 使用React Hook Form进行表单验证
   - 自定义验证规则

3. **实现搜索和过滤**
   - 按文本搜索任务
   - 按状态、优先级过滤
   - 按日期排序

4. **添加动画效果**
   - 使用CSS动画或Framer Motion
   - 添加过渡效果

### 进阶练习
1. **实现拖拽排序**
   - 使用react-beautiful-dnd实现任务拖拽
   - 保存拖拽后的顺序

2. **添加键盘快捷键**
   - 支持键盘操作和快捷键
   - 提高用户体验

3. **实现虚拟滚动**
   - 使用react-window处理大量数据
   - 优化性能

4. **添加主题切换**
   - 支持深色模式和主题定制
   - 持久化主题设置

### 挑战练习
1. **实现离线支持**
   - 使用Service Worker和IndexedDB
   - 离线数据存储和同步

2. **添加实时同步**
   - 使用WebSocket实现多用户协作
   - 实时数据更新

3. **实现国际化**
   - 支持多语言切换
   - 使用react-i18next

4. **添加PWA功能**
   - 可安装的Web应用
   - 推送通知

## 🔧 开发工具

### 开发服务器
```bash
npm run dev
# 热重载开发服务器
# 自动打开浏览器
# 代理API请求到后端
```

### 代码质量
```bash
npm run lint          # ESLint检查
npm run lint:fix      # 自动修复
npm run type-check    # TypeScript类型检查
```

### 测试
```bash
npm test              # 运行测试
npm run test:ui       # 测试UI界面
npm run test:coverage # 测试覆盖率
```

### 构建
```bash
npm run build         # 生产构建
npm run preview       # 预览构建结果
```

## 📚 学习资源

- [React官方文档](https://react.dev/)
- [TypeScript官方文档](https://www.typescriptlang.org/)
- [Zustand文档](https://github.com/pmndrs/zustand)
- [React Query文档](https://tanstack.com/query/latest)
- [React Hook Form文档](https://react-hook-form.com/)
- [Tailwind CSS文档](https://tailwindcss.com/)
- [Vite文档](https://vitejs.dev/)

## 🎉 下一步

完成本阶段学习后，你将掌握：
- ✅ React Hooks和函数式组件
- ✅ TypeScript类型系统
- ✅ 现代化状态管理
- ✅ 数据获取和缓存策略
- ✅ 组件设计和性能优化
- ✅ 测试驱动开发

准备好进入下一个阶段：全栈应用开发！ 