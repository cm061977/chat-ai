<template>
  <view class="payment-container">
    <view class="balance-card">
      <text class="balance-label">账户余额</text>
      <text class="balance-amount">¥{{ balance.toFixed(2) }}</text>
      <button class="recharge-btn" @click="showRecharge">充值</button>
    </view>

    <view class="payment-packages">
      <text class="section-title">充值套餐</text>
      <view class="package-grid">
        <view 
          v-for="pkg in packages" 
          :key="pkg.id" 
          :class="['package-card', selectedPackage === pkg.id ? 'selected' : '']"
          @click="selectedPackage = pkg.id"
        >
          <view class="package-icon">{{ pkg.icon }}</view>
          <text class="package-amount">¥{{ pkg.amount }}</text>
          <text class="package-desc">{{ pkg.description }}</text>
          <view v-if="pkg.hot" class="hot-tag">热门</view>
        </view>
      </view>
    </view>

    <view class="order-section">
      <text class="section-title">订单记录</text>
      <view v-if="orders.length === 0" class="empty-orders">
        <text class="empty-text">暂无订单记录</text>
      </view>
      <view v-else>
        <view v-for="order in orders" :key="order.id" class="order-item">
          <view class="order-info">
            <text class="order-title">{{ order.title }}</text>
            <text class="order-time">{{ order.createdAt }}</text>
          </view>
          <view class="order-meta">
            <text class="order-amount">¥{{ order.amount.toFixed(2) }}</text>
            <view :class="['order-status', order.status]">
              {{ getStatusText(order.status) }}
            </view>
          </view>
        </view>
      </view>
    </view>

    <view v-if="selectedPackage" class="pay-action">
      <button class="pay-btn" @click="handlePay">
        立即支付 ¥{{ selectedPackageAmount }}
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useChatStore } from '@/stores'

const chatStore = useChatStore()

const balance = ref(100.00)
const selectedPackage = ref<string>('')

const packages = [
  { id: '1', amount: 6, description: '60 AI 点数', icon: '💎', hot: false },
  { id: '2', amount: 30, description: '350 AI 点数', icon: '💰', hot: true },
  { id: '3', amount: 98, description: '1200 AI 点数', icon: '🏆', hot: false },
  { id: '4', amount: 198, description: '2800 AI 点数', icon: '👑', hot: false }
]

const orders = ref([
  {
    id: '1',
    title: 'AI 点数充值',
    amount: 30,
    status: 'paid',
    createdAt: '2024-01-15 14:30',
    paidAt: '2024-01-15 14:30'
  },
  {
    id: '2',
    title: '会员订阅',
    amount: 19.9,
    status: 'pending',
    createdAt: '2024-01-14 10:20'
  }
])

const selectedPackageAmount = computed(() => {
  const pkg = packages.find(p => p.id === selectedPackage.value)
  return pkg ? pkg.amount : 0
})

const showRecharge = () => {
  uni.showModal({
    title: '充值说明',
    content: '选择适合的充值套餐，AI 点数可用于使用各种 AI 工具和服务。',
    showCancel: false
  })
}

const handlePay = () => {
  const pkg = packages.find(p => p.id === selectedPackage.value)
  if (!pkg) return

  uni.showModal({
    title: '确认支付',
    content: `确定要支付 ¥${pkg.amount} 购买 ${pkg.description} 吗？`,
    success: (res) => {
      if (res.confirm) {
        uni.showLoading({ title: '支付中...' })
        
        setTimeout(() => {
          uni.hideLoading()
          balance.value += pkg.amount
          uni.showToast({ title: '支付成功', icon: 'success' })
          selectedPackage.value = ''
        }, 1500)
      }
    }
  })
}

const getStatusText = (status: string): string => {
  const statusMap: Record<string, string> = {
    pending: '待支付',
    paid: '已支付',
    failed: '支付失败',
    refunded: '已退款'
  }
  return statusMap[status] || status
}
</script>

<style scoped>
.payment-container {
  min-height: 100vh;
  padding: 20rpx;
  background: #f5f5f5;
  padding-bottom: 160rpx;
}

.balance-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 24rpx;
  padding: 40rpx;
  text-align: center;
  margin-bottom: 30rpx;
}

.balance-label {
  display: block;
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 16rpx;
}

.balance-amount {
  display: block;
  font-size: 72rpx;
  font-weight: bold;
  color: #ffffff;
  margin-bottom: 30rpx;
}

.recharge-btn {
  background: #ffffff;
  color: #667eea;
  border: none;
  border-radius: 40rpx;
  padding: 16rpx 48rpx;
  font-size: 28rpx;
  font-weight: 500;
}

.section-title {
  display: block;
  font-size: 32rpx;
  font-weight: bold;
  color: #333333;
  margin-bottom: 20rpx;
}

.payment-packages {
  background: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
}

.package-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
}

.package-card {
  background: #f8f8f8;
  border-radius: 16rpx;
  padding: 30rpx;
  text-align: center;
  position: relative;
  border: 2rpx solid transparent;
}

.package-card.selected {
  border-color: #667eea;
  background: #f0f3ff;
}

.package-icon {
  font-size: 60rpx;
  margin-bottom: 16rpx;
}

.package-amount {
  display: block;
  font-size: 40rpx;
  font-weight: bold;
  color: #333333;
  margin-bottom: 8rpx;
}

.package-desc {
  display: block;
  font-size: 24rpx;
  color: #999999;
}

.hot-tag {
  position: absolute;
  top: -10rpx;
  right: -10rpx;
  background: #ff4d4f;
  color: #ffffff;
  font-size: 20rpx;
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
}

.order-section {
  background: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
}

.empty-orders {
  text-align: center;
  padding: 60rpx 0;
}

.empty-text {
  font-size: 28rpx;
  color: #999999;
}

.order-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
}

.order-info {
  flex: 1;
}

.order-title {
  display: block;
  font-size: 30rpx;
  color: #333333;
  margin-bottom: 8rpx;
}

.order-time {
  display: block;
  font-size: 24rpx;
  color: #999999;
}

.order-meta {
  text-align: right;
}

.order-amount {
  display: block;
  font-size: 32rpx;
  font-weight: bold;
  color: #333333;
  margin-bottom: 8rpx;
}

.order-status {
  display: inline-block;
  font-size: 22rpx;
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
}

.order-status.paid { background: #f0f9ff; color: #1890ff; }
.order-status.pending { background: #fff7e6; color: #faad14; }
.order-status.failed { background: #fff1f0; color: #ff4d4f; }
.order-status.refunded { background: #f6ffed; color: #52c41a; }

.pay-action {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20rpx;
  background: #ffffff;
  border-top: 1rpx solid #e0e0e0;
}

.pay-btn {
  width: 100%;
  height: 88rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #ffffff;
  border: none;
  border-radius: 44rpx;
  font-size: 32rpx;
  font-weight: 500;
}
</style>
