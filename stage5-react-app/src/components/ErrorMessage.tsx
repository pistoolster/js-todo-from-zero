import React from 'react'
import { AlertCircle, X } from 'lucide-react'

interface ErrorMessageProps {
  message: string
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
      <div className="flex items-start">
        <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
        <div className="flex-1">
          <h3 className="text-sm font-medium text-red-800">出错了</h3>
          <p className="mt-1 text-sm text-red-700">{message}</p>
        </div>
        <button className="ml-3 text-red-400 hover:text-red-600">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export default ErrorMessage 