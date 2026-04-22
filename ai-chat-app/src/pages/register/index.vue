<template>
  <view class="register-container">
    <view class="header-section">
      <text class="title">创建账号</text>
      <text class="subtitle">开启您的 AI 之旅</text>
    </view>

    <view class="form-section">
      <view class="input-group">
        <text class="label">用户名</text>
        <input 
          v-model="username" 
          class="input" 
          placeholder="请输入用户名（4-20 位）"
          type="text"
        />
      </view>

      <view class="input-group">
        <text class="label">邮箱</text>
        <input 
          v-model="email" 
          class="input" 
          placeholder="请输入邮箱地址"
          type="text"
        />
      </view>

      <view class="input-group">
        <text class="label">密码</text>
        <input 
          v-model="password" 
          class="input" 
          placeholder="请输入密码（6 位以上）"
          type="password"
        />
      </view>

      <view class="input-group">
        <text class="label">确认密码</text>
        <input 
          v-model="confirmPassword" 
          class="input" 
          placeholder="请再次输入密码"
          type="password"
        />
      </view>

      <view class="agreement-group">
        <checkbox :checked="agreed" @change="onAgreeChange" color="#667eea" />
        <text class="agreement-text">我已阅读并同意</text>
        <text class="link-text" @click="showUserAgreement">《用户协议》</text>
        <text class="agreement-text">和</text>
        <text class="link-text" @click="showPrivacyPolicy">《隐私政策》</text>
      </view>

      <button class="register-btn" @click="handleRegister" :loading="loading" :disabled="!agreed">
        立即注册
      </button>

      <view class="login-link">
        <text class="tip-text">已有账号？</text>
        <text class="link" @click="navigateToLogin">立即登录</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { isValidEmail } from '@/utils'

const username = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const agreed = ref(false)
const loading = ref(false)

const onAgreeChange = (e: any) => {
  agreed.value = e.detail.checked
}

const handleRegister = async () => {
  if (!username.value.trim()) {
    uni.showToast({ title: '请输入用户名', icon: 'none' })
    return
  }

  if (username.value.length < 4 || username.value.length > 20) {
    uni.showToast({ title: '用户名长度 4-20 位', icon: 'none' })
    return
  }

  if (!email.value.trim()) {
    uni.showToast({ title: '请输入邮箱', icon: 'none' })
    return
  }

  if (!isValidEmail(email.value)) {
    uni.showToast({ title: '请输入正确的邮箱格式', icon: 'none' })
    return
  }

  if (!password.value) {
    uni.showToast({ title: '请输入密码', icon: 'none' })
    return
  }

  if (password.value.length < 6) {
    uni.showToast({ title: '密码至少 6 位', icon: 'none' })
    return
  }

  if (password.value !== confirmPassword.value) {
    uni.showToast({ title: '两次密码不一致', icon: 'none' })
    return
  }

  if (!agreed.value) {
    uni.showToast({ title: '请先同意用户协议', icon: 'none' })
    return
  }

  loading.value = true

  try {
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    uni.showToast({ title: '注册成功', icon: 'success' })
    
    setTimeout(() => {
      uni.navigateTo({ url: '/pages/login/index' })
    }, 1000)
  } catch (error) {
    console.error('注册失败:', error)
    uni.showToast({ title: '注册失败，请重试', icon: 'none' })
  } finally {
    loading.value = false
  }
}

const navigateToLogin = () => {
  uni.navigateTo({ url: '/pages/login/index' })
}

const showUserAgreement = () => {
  uni.showModal({
    title: '用户协议',
    content: '欢迎使用 AI 聊天助手！在使用本服务前，请您仔细阅读并理解本协议内容...',
    showCancel: false,
    confirmText: '我知道了'
  })
}

const showPrivacyPolicy = () => {
  uni.showModal({
    title: '隐私政策',
    content: '我们非常重视您的隐私保护。本政策说明我们在您使用服务时如何收集、使用和保护您的个人信息...',
    showCancel: false,
    confirmText: '我知道了'
  })
}
</script>

<style scoped>
.register-container {
  min-height: 100vh;
  padding: 60rpx 40rpx;
  background: #f5f5f5;
}

.header-section {
  text-align: center;
  margin-bottom: 60rpx;
}

.title {
  display: block;
  font-size: 56rpx;
  font-weight: bold;
  color: #333333;
  margin-bottom: 16rpx;
}

.subtitle {
  display: block;
  font-size: 28rpx;
  color: #999999;
}

.form-section {
  background: #ffffff;
  border-radius: 24rpx;
  padding: 40rpx;
}

.input-group {
  margin-bottom: 36rpx;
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

.agreement-group {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  margin: 40rpx 0;
}

.agreement-text {
  font-size: 24rpx;
  color: #666666;
}

.link-text {
  font-size: 24rpx;
  color: #667eea;
  text-decoration: underline;
}

.register-btn {
  width: 100%;
  height: 96rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #ffffff;
  border: none;
  border-radius: 12rpx;
  font-size: 32rpx;
  font-weight: 500;
}

.register-btn[disabled] {
  opacity: 0.6;
}

.login-link {
  text-align: center;
  margin-top: 40rpx;
  display: flex;
  justify-content: center;
  align-items: center;
}

.tip-text {
  font-size: 28rpx;
  color: #666666;
}

.link {
  font-size: 28rpx;
  color: #667eea;
  margin-left: 10rpx;
}
</style>
