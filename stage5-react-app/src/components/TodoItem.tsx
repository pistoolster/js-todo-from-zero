import React, { useState } from 'react'
import { CheckCircle, Circle, Trash2, Edit, Calendar, Tag } from 'lucide-react'
import { useTodoStore } from '@/stores/todoStore'
import { formatDate, isOverdue, isDueSoon, getPriorityColor, getPriorityIcon } from '@/utils/helpers'
import type { Todo } from '@/types/todo'

interface TodoItemProps {
  todo: Todo
}

const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const { updateTodo, deleteTodo, toggleTodoSelection, selectedTodos } = useTodoStore()

  const isSelected = selectedTodos.includes(todo.id)

  const handleToggleComplete = async () => {
    await updateTodo(todo.id, { completed: !todo.completed })
  }

  const handleEdit = async () => {
    if (editText.trim() && editText !== todo.text) {
      await updateTodo(todo.id, { text: editText.trim() })
    }
    setIsEditing(false)
  }

  const handleDelete = async () => {
    if (confirm('确定要删除这个任务吗？')) {
      await deleteTodo(todo.id)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEdit()
    } else if (e.key === 'Escape') {
      setIsEditing(false)
      setEditText(todo.text)
    }
  }

  return (
    <div className={`card p-4 transition-all duration-200 hover:shadow-md ${
      todo.completed ? 'opacity-75' : ''
    } ${isOverdue(todo.dueDate) ? 'border-l-4 border-l-red-500' : ''}`}>
      <div className="flex items-start space-x-3">
        {/* 选择框 */}
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => toggleTodoSelection(todo.id)}
          className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
        />

        {/* 完成状态 */}
        <button
          onClick={handleToggleComplete}
          className="mt-1 text-gray-400 hover:text-green-600 transition-colors"
        >
          {todo.completed ? (
            <CheckCircle className="w-5 h-5 text-green-600" />
          ) : (
            <Circle className="w-5 h-5" />
          )}
        </button>

        {/* 任务内容 */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleKeyPress}
              onBlur={handleEdit}
              className="input text-sm"
              autoFocus
            />
          ) : (
            <div className="space-y-2">
              <p className={`text-sm ${todo.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                {todo.text}
              </p>
              
              {/* 任务元信息 */}
              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                {/* 优先级 */}
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(todo.priority)}`}>
                  {getPriorityIcon(todo.priority)} {todo.priority}
                </span>

                {/* 截止日期 */}
                {todo.dueDate && (
                  <span className={`inline-flex items-center ${isOverdue(todo.dueDate) ? 'text-red-600' : isDueSoon(todo.dueDate) ? 'text-yellow-600' : ''}`}>
                    <Calendar className="w-3 h-3 mr-1" />
                    {formatDate(todo.dueDate, 'MM-dd HH:mm')}
                    {isOverdue(todo.dueDate) && ' (已过期)'}
                    {isDueSoon(todo.dueDate) && !isOverdue(todo.dueDate) && ' (即将到期)'}
                  </span>
                )}

                {/* 标签 */}
                {todo.tags && todo.tags.length > 0 && (
                  <span className="inline-flex items-center">
                    <Tag className="w-3 h-3 mr-1" />
                    {todo.tags.join(', ')}
                  </span>
                )}

                {/* 创建时间 */}
                <span>创建于 {formatDate(todo.createdAt, 'MM-dd HH:mm')}</span>
              </div>
            </div>
          )}
        </div>

        {/* 操作按钮 */}
        {!isEditing && (
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setIsEditing(true)}
              className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
              title="编辑"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button
              onClick={handleDelete}
              className="p-1 text-gray-400 hover:text-red-600 transition-colors"
              title="删除"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default TodoItem 