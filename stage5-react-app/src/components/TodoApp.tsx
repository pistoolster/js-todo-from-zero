import React, { useEffect } from 'react'
import { useTodoStore } from '@/stores/todoStore'
import Header from './Header'
import TodoForm from './TodoForm'
import TodoList from './TodoList'
import TodoStats from './TodoStats'
import TodoFilters from './TodoFilters'
import LoadingSpinner from './LoadingSpinner'
import ErrorMessage from './ErrorMessage'

const TodoApp: React.FC = () => {
  const { 
    loading, 
    error, 
    fetchTodos, 
    fetchStats 
  } = useTodoStore()

  useEffect(() => {
    // 初始化数据
    fetchTodos()
    fetchStats()
  }, [fetchTodos, fetchStats])

  if (loading && !error) {
    return <LoadingSpinner />
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="space-y-6">
        {/* 头部 */}
        <Header />
        
        {/* 错误信息 */}
        {error && <ErrorMessage message={error} />}
        
        {/* 统计信息 */}
        <TodoStats />
        
        {/* 添加任务表单 */}
        <TodoForm />
        
        {/* 过滤器 */}
        <TodoFilters />
        
        {/* 任务列表 */}
        <TodoList />
      </div>
    </div>
  )
}

export default TodoApp 