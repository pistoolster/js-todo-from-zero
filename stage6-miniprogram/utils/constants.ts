// utils/constants.ts - 常量定义

// 应用配置
export const APP_CONFIG = {
  NAME: 'Todo清单',
  VERSION: '1.0.0',
  AUTHOR: 'Your Name',
  DESCRIPTION: '简单易用的任务管理小程序'
}

// 云开发配置
export const CLOUD_CONFIG = {
  ENV_ID: 'todo-app-12345', // 请替换为你的实际云开发环境ID
  COLLECTION_NAME: 'todos',
  FUNCTION_NAMES: {
    GET_OPENID: 'getOpenid',
    SEND_NOTIFICATION: 'sendNotification'
  }
}

// 存储键名
export const STORAGE_KEYS = {
  TODOS: 'todos',
  USER_INFO: 'userInfo',
  OPENID: 'openid',
  APP_CONFIG: 'appConfig'
}

// 任务优先级
export const PRIORITY_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high'
} as const

// 任务状态
export const TASK_STATUS = {
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed'
} as const

// 主题模式
export const THEME_MODES = {
  LIGHT: 'light',
  DARK: 'dark'
} as const

// 语言设置
export const LANGUAGES = {
  ZH: 'zh',
  EN: 'en'
} as const

// 错误信息
export const ERROR_MESSAGES = {
  NETWORK_ERROR: '网络连接失败，请检查网络设置',
  AUTH_FAILED: '授权失败，请重新登录',
  DATA_LOAD_FAILED: '数据加载失败，请重试',
  SAVE_FAILED: '保存失败，请重试',
  DELETE_FAILED: '删除失败，请重试',
  SYNC_FAILED: '同步失败，请检查网络连接',
  INVALID_INPUT: '输入内容无效，请检查',
  STORAGE_FULL: '存储空间不足，请清理缓存',
  UNKNOWN_ERROR: '未知错误，请重试'
}

// 成功信息
export const SUCCESS_MESSAGES = {
  SAVE_SUCCESS: '保存成功',
  DELETE_SUCCESS: '删除成功',
  SYNC_SUCCESS: '同步成功',
  LOGIN_SUCCESS: '登录成功',
  LOGOUT_SUCCESS: '已退出登录',
  CLEAR_SUCCESS: '清除成功',
  EXPORT_SUCCESS: '导出成功',
  IMPORT_SUCCESS: '导入成功'
}

// 提示信息
export const TIP_MESSAGES = {
  CONFIRM_DELETE: '确定要删除这个任务吗？',
  CONFIRM_CLEAR: '确定要清除所有缓存数据吗？此操作不可恢复。',
  CONFIRM_LOGOUT: '确定要退出登录吗？',
  NEED_LOGIN: '请先登录以使用完整功能',
  NO_DATA: '暂无数据',
  LOADING: '加载中...',
  SYNCING: '同步中...',
  SAVING: '保存中...'
}

// 验证规则
export const VALIDATION_RULES = {
  TEXT_MAX_LENGTH: 100,
  TEXT_MIN_LENGTH: 1,
  PRIORITY_VALUES: ['low', 'medium', 'high'],
  STATUS_VALUES: ['all', 'active', 'completed']
}

// 样式常量
export const STYLE_CONSTANTS = {
  PRIMARY_COLOR: '#1aad19',
  SUCCESS_COLOR: '#52c41a',
  WARNING_COLOR: '#fa8c16',
  ERROR_COLOR: '#f5222d',
  INFO_COLOR: '#1890ff',
  BORDER_RADIUS: '8px',
  SHADOW: '0 2px 4px rgba(0, 0, 0, 0.1)',
  TRANSITION: 'all 0.3s ease'
}

// 时间格式
export const TIME_FORMATS = {
  DATE: 'YYYY-MM-DD',
  TIME: 'HH:mm',
  DATETIME: 'YYYY-MM-DD HH:mm',
  RELATIVE: 'relative'
}

// 分页配置
export const PAGINATION_CONFIG = {
  PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100
}

// 缓存配置
export const CACHE_CONFIG = {
  TTL: 5 * 60 * 1000, // 5分钟
  MAX_SIZE: 10 * 1024 * 1024 // 10MB
} 