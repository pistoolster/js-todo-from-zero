// app.ts
App<{
  globalData: {
    userInfo?: WechatMiniprogram.UserInfo
    openid?: string
    todos: Todo[]
  }
}>({
  globalData: {
    todos: []
  },

  onLaunch() {
    console.log('小程序启动')
    this.initCloud()
    this.checkAuth()
  },

  onShow() {
    console.log('小程序显示')
  },

  onHide() {
    console.log('小程序隐藏')
  },

  onError(msg: string) {
    console.error('小程序错误:', msg)
  },

  // 初始化云开发
  initCloud() {
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力')
      return
    }

    wx.cloud.init({
      env: 'todo-app-12345', // 请替换为你的实际云开发环境ID
      traceUser: true
    })
  },

  // 检查用户授权
  async checkAuth() {
    try {
      const openid = wx.getStorageSync('openid')
      const userInfo = wx.getStorageSync('userInfo')
      
      if (openid && userInfo) {
        this.globalData.openid = openid
        this.globalData.userInfo = userInfo
        console.log('用户已授权')
      } else {
        console.log('用户未授权')
      }
    } catch (error) {
      console.error('检查授权失败:', error)
    }
  }
}) 