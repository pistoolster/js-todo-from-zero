// services/auth.ts - 认证服务类

import { UserInfo } from '../types/todo'

class AuthService {
  // 获取用户信息
  async getUserInfo(): Promise<WechatMiniprogram.UserInfo> {
    return new Promise((resolve, reject) => {
      wx.getUserProfile({
        desc: '用于完善用户资料',
        success: (res) => {
          resolve(res.userInfo)
        },
        fail: reject
      })
    })
  }

  // 获取用户openid
  async getOpenid(): Promise<string> {
    try {
      const { result } = await wx.cloud.callFunction({
        name: 'getOpenid'
      })
      return result.openid
    } catch (error) {
      console.error('获取openid失败:', error)
      throw error
    }
  }

  // 登录处理
  async login(): Promise<{ userInfo: WechatMiniprogram.UserInfo; openid: string }> {
    try {
      // 获取用户信息
      const userInfo = await this.getUserInfo()
      
      // 获取openid
      const openid = await this.getOpenid()
      
      // 保存到本地存储
      wx.setStorageSync('userInfo', userInfo)
      wx.setStorageSync('openid', openid)
      
      console.log('登录成功', { userInfo, openid })
      
      return { userInfo, openid }
    } catch (error) {
      console.error('登录失败:', error)
      throw error
    }
  }

  // 检查登录状态
  checkLoginStatus(): { isLoggedIn: boolean; userInfo?: WechatMiniprogram.UserInfo; openid?: string } {
    try {
      const userInfo = wx.getStorageSync('userInfo')
      const openid = wx.getStorageSync('openid')
      
      return {
        isLoggedIn: !!(userInfo && openid),
        userInfo,
        openid
      }
    } catch (error) {
      console.error('检查登录状态失败:', error)
      return { isLoggedIn: false }
    }
  }

  // 退出登录
  logout(): void {
    try {
      wx.removeStorageSync('userInfo')
      wx.removeStorageSync('openid')
      console.log('退出登录成功')
    } catch (error) {
      console.error('退出登录失败:', error)
    }
  }

  // 检查用户授权
  async checkUserAuth(): Promise<boolean> {
    try {
      const { authSetting } = await wx.getSetting()
      return authSetting['scope.userInfo'] || false
    } catch (error) {
      console.error('检查用户授权失败:', error)
      return false
    }
  }

  // 请求用户授权
  async requestUserAuth(): Promise<boolean> {
    try {
      const { authSetting } = await wx.getSetting()
      
      if (authSetting['scope.userInfo'] === false) {
        // 用户之前拒绝过授权
        wx.showModal({
          title: '需要授权',
          content: '请在小程序设置中开启用户信息授权',
          showCancel: false
        })
        return false
      }
      
      // 请求授权
      const { confirm } = await wx.showModal({
        title: '授权提示',
        content: '需要获取您的用户信息',
        confirmText: '确定',
        cancelText: '取消'
      })
      
      if (confirm) {
        await this.login()
        return true
      }
      
      return false
    } catch (error) {
      console.error('请求用户授权失败:', error)
      return false
    }
  }
}

export const authService = new AuthService() 