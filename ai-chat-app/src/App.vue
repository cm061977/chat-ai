<script setup lang="ts">
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app'
import { useUserStore } from '@/stores/user'

onLaunch(() => {
  console.log('App Launch')
  
  // #ifdef MP-WEIXIN
  console.log('当前运行在：微信小程序')
  // 检查微信登录状态
  checkWeixinLogin()
  // #endif
  
  // #ifdef APP-PLUS
  console.log('当前运行在：APP')
  // 检查APP登录状态
  checkAppLogin()
  // #endif
  
  // #ifdef H5
  console.log('当前运行在：H5')
  // 检查H5登录状态
  checkH5Login()
  // #endif
  
  // 初始化用户信息
  initUserInfo()
})

onShow(() => {
  console.log('App Show')
  // 每次显示时刷新用户信息
  refreshUserInfo()
})

onHide(() => {
  console.log('App Hide')
})

// 检查微信小程序登录
function checkWeixinLogin() {
  // #ifdef MP-WEIXIN
  const loginStatus = uni.getStorageSync('loginStatus')
  if (!loginStatus) {
    // 静默登录
    uni.login({
      provider: 'weixin',
      success: (loginRes) => {
        console.log('微信登录code:', loginRes.code)
        // 可以将code发送到后端换取token
      },
      fail: (err) => {
        console.error('微信登录失败:', err)
      }
    })
  }
  // #endif
}

// 检查APP登录
function checkAppLogin() {
  // #ifdef APP-PLUS
  const loginStatus = uni.getStorageSync('loginStatus')
  if (!loginStatus) {
    // 检查是否有一键登录能力
    plus.runtime.getProperty(plus.runtime.appid, (widgetInfo) => {
      console.log('APP ID:', widgetInfo.appid)
    })
  }
  // #endif
}

// 检查H5登录
function checkH5Login() {
  // #ifdef H5
  // H5端可以检查cookie或localStorage
  const token = uni.getStorageSync('token')
  if (!token) {
    console.log('H5未登录，需要跳转到登录页')
  }
  // #endif
}

// 初始化用户信息
function initUserInfo() {
  const userStore = useUserStore()
  const token = uni.getStorageSync('token')
  if (token) {
    userStore.fetchUserInfo()
  }
}

// 刷新用户信息
function refreshUserInfo() {
  const userStore = useUserStore()
  if (userStore.isLoggedIn) {
    userStore.fetchUserInfo()
  }
}
</script>

<style>
/* 全局样式 - 支持多端 */
page {
  background-color: #f5f5f5;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  font-size: 28rpx;
  line-height: 1.5;
  box-sizing: border-box;
}

/* 安全区域适配 - APP和全面屏手机 */
.safe-area-inset-bottom {
  padding-bottom: constant(safe-area-inset-bottom);
  padding-bottom: env(safe-area-inset-bottom);
}

.safe-area-inset-top {
  padding-top: constant(safe-area-inset-top);
  padding-top: env(safe-area-inset-top);
}

.container {
  padding: 20rpx;
  box-sizing: border-box;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #ffffff;
  border: none;
  border-radius: 12rpx;
  padding: 24rpx 40rpx;
  font-size: 32rpx;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.2s;
}

.btn-primary:active {
  opacity: 0.8;
}

.btn-secondary {
  background: #ffffff;
  color: #667eea;
  border: 2rpx solid #667eea;
  border-radius: 12rpx;
  padding: 22rpx 38rpx;
  font-size: 32rpx;
  font-weight: 500;
}

.btn-secondary:active {
  background: #f5f5f5;
}

.card {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
}

.text-primary {
  color: #667eea;
}

.text-secondary {
  color: #999999;
}

.text-center {
  text-align: center;
}

.flex {
  display: flex;
}

.flex-col {
  display: flex;
  flex-direction: column;
}

.items-center {
  align-items: center;
}

.justify-between {
  justify-content: space-between;
}

.gap-2 {
  gap: 20rpx;
}

.mt-4 {
  margin-top: 40rpx;
}

.mb-4 {
  margin-bottom: 40rpx;
}

/* 隐藏滚动条但保留功能 */
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}

.hide-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* 多行文本省略 */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 单行文本省略 */
.text-ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
