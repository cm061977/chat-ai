import type { ApiResponse } from '@/types'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.example.com'

interface RequestOptions {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  data?: any
  header?: Record<string, string>
  needAuth?: boolean
  timeout?: number
}

/**
 * 通用请求封装，支持微信小程序、APP和H5
 */
export function request<T = any>(options: RequestOptions): Promise<ApiResponse<T>> {
  const { url, method = 'GET', data, header = {}, needAuth = true, timeout = 30000 } = options
  
  // 获取 token（兼容多端）
  const token = uni.getStorageSync('token')
  
  return new Promise((resolve, reject) => {
    uni.request({
      url: url.startsWith('http') ? url : `${BASE_URL}${url}`,
      method,
      data,
      header: {
        'Content-Type': 'application/json',
        ...(needAuth && token ? { Authorization: `Bearer ${token}` } : {}),
        ...header
      },
      timeout,
      // #ifdef MP-WEIXIN
      enableHttp2: true,
      sslVerify: true,
      // #endif
      // #ifdef APP-PLUS
      dataType: 'json',
      responseType: 'text',
      // #endif
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data as ApiResponse<T>)
        } else if (res.statusCode === 401) {
          uni.showToast({ 
            title: '请先登录', 
            icon: 'none',
            duration: 2000
          })
          // 清除本地缓存
          uni.removeStorageSync('token')
          uni.removeStorageSync('userInfo')
          // 跳转到登录页
          setTimeout(() => {
            uni.reLaunch({ url: '/pages/login/index' })
          }, 1500)
          reject(new Error('未授权'))
        } else if (res.statusCode === 403) {
          uni.showToast({ title: '无权限访问', icon: 'none' })
          reject(new Error('无权限'))
        } else if (res.statusCode >= 500) {
          uni.showToast({ title: '服务器错误', icon: 'none' })
          reject(new Error('服务器错误'))
        } else {
          reject(new Error(res.data?.message || '请求失败'))
        }
      },
      fail: (err) => {
        console.error('请求错误:', err)
        // #ifdef MP-WEIXIN
        if (err.errMsg.includes('timeout')) {
          uni.showToast({ title: '请求超时', icon: 'none' })
        } else if (err.errMsg.includes('fail')) {
          uni.showToast({ title: '网络异常', icon: 'none' })
        }
        // #endif
        // #ifdef H5
        uni.showToast({ title: '网络错误', icon: 'none' })
        // #endif
        // #ifdef APP-PLUS
        plus.nativeUI.alert('网络异常，请检查网络连接', () => {}, '提示')
        // #endif
        reject(err)
      }
    })
  })
}

/**
 * 文件上传封装
 */
export function uploadFile<T = any>(options: {
  url: string
  filePath: string
  name?: string
  formData?: Record<string, any>
  needAuth?: boolean
}): Promise<ApiResponse<T>> {
  const { url, filePath, name = 'file', formData = {}, needAuth = true } = options
  const token = uni.getStorageSync('token')
  
  return new Promise((resolve, reject) => {
    uni.uploadFile({
      url: url.startsWith('http') ? url : `${BASE_URL}${url}`,
      filePath,
      name,
      formData,
      header: {
        ...(needAuth && token ? { Authorization: `Bearer ${token}` } : {})
      },
      // #ifdef MP-WEIXIN
      timeout: 60000,
      // #endif
      success: (res) => {
        try {
          const data = JSON.parse(res.data)
          if (res.statusCode === 200) {
            resolve(data as ApiResponse<T>)
          } else {
            reject(new Error(data.message || '上传失败'))
          }
        } catch (e) {
          reject(new Error('响应解析失败'))
        }
      },
      fail: (err) => {
        console.error('上传失败:', err)
        uni.showToast({ title: '上传失败', icon: 'none' })
        reject(err)
      }
    })
  })
}

/**
 * 支付封装 - 支持微信支付、支付宝
 */
export function payOrder(orderInfo: {
  orderId: string
  provider?: 'wxpay' | 'alipay' | 'appleappstore' | 'googleplay'
}): Promise<void> {
  return new Promise(async (resolve, reject) => {
    try {
      // #ifdef MP-WEIXIN
      // 微信小程序支付
      const res = await request({ url: `/payment/wx/${orderInfo.orderId}`, method: 'GET' })
      uni.requestPayment({
        timeStamp: res.data.timeStamp,
        nonceStr: res.data.nonceStr,
        package: res.data.package,
        signType: res.data.signType,
        paySign: res.data.paySign,
        success: () => {
          uni.showToast({ title: '支付成功', icon: 'success' })
          resolve()
        },
        fail: (err) => {
          console.error('支付失败:', err)
          uni.showToast({ title: '支付取消', icon: 'none' })
          reject(err)
        }
      })
      // #endif
      
      // #ifdef APP-PLUS
      // APP支付
      const paymentRes = await request({ 
        url: `/payment/${orderInfo.provider || 'wxpay'}/${orderInfo.orderId}`, 
        method: 'GET' 
      })
      
      uni.requestPayment({
        provider: orderInfo.provider || 'wxpay',
        orderInfo: paymentRes.data,
        success: () => {
          uni.showToast({ title: '支付成功', icon: 'success' })
          resolve()
        },
        fail: (err) => {
          console.error('支付失败:', err)
          uni.showToast({ title: '支付取消', icon: 'none' })
          reject(err)
        }
      })
      // #endif
      
      // #ifdef H5
      // H5支付 - 跳转到支付页面
      const h5Res = await request({ 
        url: `/payment/h5/${orderInfo.orderId}`, 
        method: 'GET' 
      })
      
      if (h5Res.data.payUrl) {
        // 打开支付页面
        window.location.href = h5Res.data.payUrl
        resolve()
      } else {
        reject(new Error('未获取到支付链接'))
      }
      // #endif
    } catch (error) {
      reject(error)
    }
  })
}

export const api = {
  // 用户相关
  login: (data: { username: string; password: string }) => 
    request({ url: '/auth/login', method: 'POST', data, needAuth: false }),
  
  register: (data: { username: string; email: string; password: string }) => 
    request({ url: '/auth/register', method: 'POST', data, needAuth: false }),
  
  getUserInfo: () => request({ url: '/user/info' }),
  updateUserInfo: (data: any) => request({ url: '/user/update', method: 'PUT', data }),
  
  // AI聊天相关
  sendMessage: (data: { content: string; conversationId?: string }) => 
    request({ url: '/ai/chat', method: 'POST', data, timeout: 60000 }),
  
  getConversations: () => request({ url: '/ai/conversations' }),
  deleteConversation: (id: string) => request({ url: `/ai/conversations/${id}`, method: 'DELETE' }),
  
  // AI工具相关
  getTools: () => request({ url: '/ai/tools' }),
  getToolDetail: (toolId: string) => request({ url: `/ai/tools/${toolId}` }),
  useTool: (data: { toolId: string; params: any }) => 
    request({ url: '/ai/tool/use', method: 'POST', data, timeout: 60000 }),
  
  // 好友相关
  getFriends: () => request({ url: '/friends' }),
  searchFriends: (keyword: string) => request({ url: `/friends/search?keyword=${keyword}` }),
  addFriend: (data: { friendId: string; remark?: string }) => 
    request({ url: '/friends/add', method: 'POST', data }),
  removeFriend: (friendId: string) => 
    request({ url: `/friends/${friendId}`, method: 'DELETE' }),
  updateFriendRemark: (friendId: string, remark: string) => 
    request({ url: `/friends/${friendId}/remark`, method: 'PUT', data: { remark } }),
  
  // 消息相关
  getMessages: (friendId: string) => request({ url: `/messages/${friendId}` }),
  sendMessageToFriend: (data: { friendId: string; content: string; type?: 'text' | 'image' }) => 
    request({ url: '/messages/send', method: 'POST', data }),
  
  // 支付相关
  createOrder: (data: { amount: number; title: string; type?: string }) => 
    request({ url: '/payment/create', method: 'POST', data }),
  
  payOrder: (data: { orderId: string; provider?: 'wxpay' | 'alipay' }) => 
    payOrder({ orderId: data.orderId, provider: data.provider }),
  
  getOrders: (params?: { status?: number; page?: number; size?: number }) => 
    request({ url: '/payment/orders', data: params }),
  
  getOrderDetail: (orderId: string) => request({ url: `/payment/orders/${orderId}` }),
  
  // 余额相关
  getBalance: () => request({ url: '/user/balance' }),
  recharge: (data: { amount: number }) => request({ url: '/payment/recharge', method: 'POST', data }),
  
  // 文件上传
  uploadImage: (filePath: string) => 
    uploadFile({ url: '/upload/image', filePath, name: 'image' }),
  uploadFile: (filePath: string, name: string = 'file') => 
    uploadFile({ url: '/upload/file', filePath, name })
}

export default request
