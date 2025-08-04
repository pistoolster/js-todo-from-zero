import React from 'react'
import { ClipboardList } from 'lucide-react'

const EmptyState: React.FC = () => {
  return (
    <div className="text-center py-12">
      <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
        <ClipboardList className="w-12 h-12 text-gray-400" />
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-2">暂无任务</h3>
      <p className="text-gray-500 mb-6">开始添加你的第一个任务吧！</p>
      <div className="text-sm text-gray-400">
        💡 提示：点击上方的"添加任务"按钮来创建新任务
      </div>
    </div>
  )
}

export default EmptyState 