<template>
  <view class="login-container">
    <view class="logo-section">
      <view class="logo-icon">🤖</view>
      <text class="app-name">AI聊天助手</text>
      <text class="app-desc">智能对话，无限可能</text>
    </view>

    <view class="form-section">
      <view class="input-group">
        <text class="label">用户名</text>
        <input 
          v-model="username" 
          class="input" 
          placeholder="请输入用户名"
          type="text"
        />
      </view>

      <view class="input-group">
        <text class="label">密码</text>
        <input 
          v-model="password" 
          class="input" 
          placeholder="请输入密码"
          type="password"
        />
      </view>

      <button class="login-btn" @click="handleLogin" :loading="loading">
        登录
      </button>

      <view class="extra-actions">
        <text class="link" @click="navigateToRegister">注册账号</text>
        <text class="link" @click="handleForgotPassword">忘记密码？</text>
      </view>
    </view>

    <view class="footer-section">
      <text class="footer-text">登录即表示同意</text>
      <text class="link-text">《用户协议》</text>
      <text class="footer-text">和</text>
      <text class="link-text">《隐私政策》</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '@/stores'
import { isValidEmail } from '@/utils'

const userStore = useUserStore()

const username = ref('')
const password = ref('')
const loading = ref(false)

const handleLogin = async () => {
  if (!username.value.trim()) {
    uni.showToast({ title: '请输入用户名', icon: 'none' })
    return
  }

  if (!password.value) {
    uni.showToast({ title: '请输入密码', icon: 'none' })
    return
  }

  loading.value = true

  try {
    // 模拟登录请求
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const mockUser = {
      id: '1',
      username: username.value,
      email: `${username.value}@example.com`,
      avatar: '/static/avatars/default.png',
      createdAt: new Date().toISOString()
    }

    userStore.setToken('mock-token-' + Date.now())
    userStore.setUserInfo(mockUser)

    uni.showToast({ title: '登录成功', icon: 'success' })
    
    setTimeout(() => {
      uni.switchTab({ url: '/pages/ai-chat/index' })
    }, 1000)
  } catch (error) {
    console.error('登录失败:', error)
    uni.showToast({ title: '登录失败，请重试', icon: 'none' })
  } finally {
    loading.value = false
  }
}

const navigateToRegister = () => {
  uni.navigateTo({ url: '/pages/register/index' })
}

const handleForgotPassword = () => {
  uni.showToast({ title: '请联系客服重置密码', icon: 'none' })
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  padding: 80rpx 40rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  flex-direction: column;
}

.logo-section {
  text-align: center;
  margin-bottom: 80rpx;
}

.logo-icon {
  font-size: 120rpx;
  margin-bottom: 20rpx;
}

.app-name {
  display: block;
  font-size: 48rpx;
  font-weight: bold;
  color: #ffffff;
  margin-bottom: 16rpx;
}

.app-desc {
  display: block;
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.8);
}

.form-section {
  background: #ffffff;
  border-radius: 24rpx;
  padding: 40rpx;
  flex: 1;
}

.input-group {
  margin-bottom: 40rpx;
}

.label {
  display: block;
  font-size: 28rpx;
  color: #333333;
  margin-bottom: 16rpx;
  font-weight: 500;
}

.input {
  width: 100%;
  height: 88rpx;
  background: #f5f5f5;
  border-radius: 12rpx;
  padding: 0 24rpx;
  font-size: 30rpx;
  box-sizing: border-box;
}

.login-btn {
  width: 100%;
  height: 96rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #ffffff;
  border: none;
  border-radius: 12rpx;
  font-size: 32rpx;
  font-weight: 500;
  margin-top: 20rpx;
}

.extra-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 40rpx;
}

.link {
  font-size: 26rpx;
  color: #667eea;
}

.footer-section {
  text-align: center;
  margin-top: 60rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
}

.footer-text {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.7);
}

.link-text {
  font-size: 24rpx;
  color: #ffffff;
  text-decoration: underline;
  margin: 0 8rpx;
}
</style>
