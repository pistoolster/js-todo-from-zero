// pages/settings/settings.ts - 设置页面

import { authService } from '../../services/auth'
import { storageService } from '../../services/storage'
import { todoService } from '../../services/todo'

Page({
  data: {
    userInfo: null as any,
    isLoggedIn: false,
    config: {
      enableNotification: true,
      enableSync: true,
      theme: 'light',
      language: 'zh'
    },
    storageInfo: {
      used: 0,
      limit: 0,
      isEnough: true
    },
    loading: false
  },

  onLoad() {
    console.log('设置页面加载')
    this.loadSettings()
  },

  onShow() {
    console.log('设置页面显示')
    this.checkLoginStatus()
    this.loadStorageInfo()
  },

  // 加载设置
  loadSettings() {
    const config = storageService.getConfig()
    this.setData({ config })
  },

  // 检查登录状态
  checkLoginStatus() {
    const { isLoggedIn, userInfo } = authService.checkLoginStatus()
    this.setData({ isLoggedIn, userInfo })
  },

  // 加载存储信息
  loadStorageInfo() {
    const storageInfo = storageService.checkStorageSpace()
    this.setData({ storageInfo })
  },

  // 处理登录
  async handleLogin() {
    try {
      this.setData({ loading: true })
      const { userInfo } = await authService.login()
      this.setData({ isLoggedIn: true, userInfo })
      wx.showToast({ title: '登录成功', icon: 'success' })
    } catch (error) {
      console.error('登录失败:', error)
      wx.showToast({ title: '登录失败', icon: 'error' })
    } finally {
      this.setData({ loading: false })
    }
  },

  // 处理退出登录
  handleLogout() {
    wx.showModal({
      title: '确认退出',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          authService.logout()
          this.setData({ isLoggedIn: false, userInfo: null })
          wx.showToast({ title: '已退出登录', icon: 'success' })
        }
      }
    })
  },

  // 切换通知设置
  onNotificationChange(e: any) {
    const enableNotification = e.detail.value
    const config = { ...this.data.config, enableNotification }
    this.setData({ config })
    storageService.saveConfig(config)
  },

  // 切换同步设置
  onSyncChange(e: any) {
    const enableSync = e.detail.value
    const config = { ...this.data.config, enableSync }
    this.setData({ config })
    storageService.saveConfig(config)
  },

  // 选择主题
  onThemeChange(e: any) {
    const theme = e.detail.value
    const config = { ...this.data.config, theme }
    this.setData({ config })
    storageService.saveConfig(config)
  },

  // 选择语言
  onLanguageChange(e: any) {
    const language = e.detail.value
    const config = { ...this.data.config, language }
    this.setData({ config })
    storageService.saveConfig(config)
  },

  // 数据同步
  async syncData() {
    try {
      this.setData({ loading: true })
      
      if (!this.data.isLoggedIn) {
        wx.showToast({ title: '请先登录', icon: 'error' })
        return
      }

      const localTodos = storageService.getTodos()
      await todoService.syncLocalTodos(localTodos)
      
      wx.showToast({ title: '同步成功', icon: 'success' })
    } catch (error) {
      console.error('同步失败:', error)
      wx.showToast({ title: '同步失败', icon: 'error' })
    } finally {
      this.setData({ loading: false })
    }
  },

  // 清除缓存
  clearCache() {
    wx.showModal({
      title: '确认清除',
      content: '确定要清除所有缓存数据吗？此操作不可恢复。',
      confirmText: '清除',
      confirmColor: '#ff4444',
      success: (res) => {
        if (res.confirm) {
          storageService.clearAll()
          this.setData({
            userInfo: null,
            isLoggedIn: false,
            config: {
              enableNotification: true,
              enableSync: true,
              theme: 'light',
              language: 'zh'
            }
          })
          wx.showToast({ title: '清除成功', icon: 'success' })
        }
      }
    })
  },

  // 导出数据
  exportData() {
    try {
      const todos = storageService.getTodos()
      const data = {
        todos,
        exportTime: new Date().toISOString(),
        version: '1.0.0'
      }
      
      const dataStr = JSON.stringify(data, null, 2)
      
      // 复制到剪贴板
      wx.setClipboardData({
        data: dataStr,
        success: () => {
          wx.showToast({ title: '数据已复制到剪贴板', icon: 'success' })
        }
      })
    } catch (error) {
      console.error('导出失败:', error)
      wx.showToast({ title: '导出失败', icon: 'error' })
    }
  },

  // 导入数据
  importData() {
    wx.showModal({
      title: '导入数据',
      content: '请将导出的数据粘贴到输入框中',
      editable: true,
      placeholderText: '粘贴JSON数据',
      success: (res) => {
        if (res.confirm && res.content) {
          try {
            const data = JSON.parse(res.content)
            if (data.todos && Array.isArray(data.todos)) {
              storageService.saveTodos(data.todos)
              wx.showToast({ title: '导入成功', icon: 'success' })
            } else {
              throw new Error('数据格式错误')
            }
          } catch (error) {
            console.error('导入失败:', error)
            wx.showToast({ title: '数据格式错误', icon: 'error' })
          }
        }
      }
    })
  },

  // 关于应用
  aboutApp() {
    wx.showModal({
      title: '关于Todo清单',
      content: '版本：1.0.0\n\n一个简单易用的任务管理小程序，支持本地存储和云端同步。',
      showCancel: false
    })
  },

  // 用户反馈
  feedback() {
    wx.showModal({
      title: '用户反馈',
      content: '如有问题或建议，请通过以下方式联系我们：\n\n邮箱：feedback@example.com\n微信：todo-support',
      showCancel: false
    })
  },

  // 分享应用
  shareApp() {
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    })
  },

  // 分享给朋友
  onShareAppMessage() {
    return {
      title: 'Todo清单 - 简单易用的任务管理工具',
      path: '/pages/index/index',
      imageUrl: '/images/share.png'
    }
  },

  // 分享到朋友圈
  onShareTimeline() {
    return {
      title: 'Todo清单 - 简单易用的任务管理工具',
      imageUrl: '/images/share.png'
    }
  }
}) 