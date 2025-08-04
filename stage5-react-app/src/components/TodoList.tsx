import React from 'react'
import { useTodoStore } from '@/stores/todoStore'
import TodoItem from './TodoItem'
import EmptyState from './EmptyState'

const TodoList: React.FC = () => {
  const { getFilteredTodos, selectedTodos, selectAllTodos, clearSelection, deleteTodos } = useTodoStore()
  const todos = getFilteredTodos()

  const handleSelectAll = () => {
    if (selectedTodos.length === todos.length) {
      clearSelection()
    } else {
      selectAllTodos()
    }
  }

  const handleBatchDelete = async () => {
    if (selectedTodos.length === 0) return
    
    if (confirm(`确定要删除选中的 ${selectedTodos.length} 个任务吗？`)) {
      await deleteTodos(selectedTodos)
    }
  }

  if (todos.length === 0) {
    return <EmptyState />
  }

  return (
    <div className="space-y-4">
      {/* 批量操作 */}
      {selectedTodos.length > 0 && (
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">
              已选择 {selectedTodos.length} 个任务
            </span>
            <div className="flex gap-2">
              <button
                onClick={clearSelection}
                className="btn btn-secondary btn-sm"
              >
                取消选择
              </button>
              <button
                onClick={handleBatchDelete}
                className="btn btn-danger btn-sm"
              >
                批量删除
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 任务列表 */}
      <div className="space-y-3">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </div>
    </div>
  )
}

export default TodoList 