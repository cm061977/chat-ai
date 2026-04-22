<template>
  <view class="chat-container">
    <view class="message-list" ref="messageListRef">
      <view v-if="messages.length === 0" class="empty-state">
        <text class="empty-icon">🤖</text>
        <text class="empty-text">开始与 AI 对话吧</text>
        <text class="empty-hint">问我任何问题，我都会尽力回答</text>
      </view>
      
      <view v-for="msg in messages" :key="msg.id" 
            :class="['message-item', msg.isUser ? 'message-user' : 'message-ai']">
        <view class="avatar">{{ msg.isUser ? '👤' : '🤖' }}</view>
        <view class="message-content">
          <text class="message-text">{{ msg.content }}</text>
          <text class="message-time">{{ formatTime(msg.timestamp) }}</text>
        </view>
      </view>
      
      <view v-if="isTyping" class="typing-indicator">
        <text class="dot">●</text>
        <text class="dot">●</text>
        <text class="dot">●</text>
      </view>
    </view>

    <view class="input-area">
      <input 
        v-model="inputText" 
        class="message-input" 
        placeholder="输入消息..."
        confirm-type="send"
        @confirm="sendMessage"
      />
      <button class="send-btn" @click="sendMessage" :disabled="!inputText.trim()">
        <text>发送</text>
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useChatStore, useUserStore } from '@/stores'
import { formatTime } from '@/utils'

const chatStore = useChatStore()
const userStore = useUserStore()

const inputText = ref('')
const messageListRef = ref(null)

const messages = computed(() => chatStore.messages)
const isTyping = computed(() => chatStore.isTyping)

const sendMessage = async () => {
  const content = inputText.value.trim()
  if (!content) return

  chatStore.addMessage(content, true)
  inputText.value = ''
  chatStore.setTyping(true)

  setTimeout(() => {
    const responses = [
      '这是一个很好的问题！让我为您详细解答...',
      '我明白了，根据您的描述，我认为...',
      '感谢您的提问！从专业角度来看...',
      '很有趣的想法！我们可以从以下几个方面分析...'
    ]
    const randomResponse = responses[Math.floor(Math.random() * responses.length)]
    chatStore.addMessage(randomResponse, false)
    chatStore.setTyping(false)
  }, 1500)
}

const clearChat = () => {
  uni.showModal({
    title: '清空对话',
    content: '确定要清空当前对话吗？',
    success: (res) => {
      if (res.confirm) {
        chatStore.clearMessages()
      }
    }
  })
}
</script>

<style scoped>
.chat-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #f5f5f5;
}

.message-list {
  flex: 1;
  overflow-y: auto;
  padding: 30rpx;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60vh;
  text-align: center;
}

.empty-icon {
  font-size: 120rpx;
  margin-bottom: 30rpx;
}

.empty-text {
  font-size: 36rpx;
  color: #333333;
  margin-bottom: 16rpx;
}

.empty-hint {
  font-size: 28rpx;
  color: #999999;
}

.message-item {
  display: flex;
  margin-bottom: 30rpx;
}

.message-user {
  flex-direction: row-reverse;
}

.avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  background: #e0e0e0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
  flex-shrink: 0;
}

.message-content {
  max-width: 70%;
  padding: 24rpx;
  border-radius: 16rpx;
  margin: 0 20rpx;
}

.message-user .message-content {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #ffffff;
}

.message-ai .message-content {
  background: #ffffff;
  color: #333333;
}

.message-text {
  font-size: 30rpx;
  line-height: 1.6;
  word-wrap: break-word;
}

.message-time {
  display: block;
  font-size: 22rpx;
  opacity: 0.7;
  margin-top: 12rpx;
}

.typing-indicator {
  display: flex;
  align-items: center;
  padding: 20rpx;
}

.dot {
  font-size: 16rpx;
  color: #999999;
  margin-right: 8rpx;
  animation: bounce 1.4s infinite ease-in-out both;
}

.dot:nth-child(1) { animation-delay: -0.32s; }
.dot:nth-child(2) { animation-delay: -0.16s; }

@keyframes bounce {
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1); }
}

.input-area {
  display: flex;
  align-items: center;
  padding: 20rpx;
  background: #ffffff;
  border-top: 1rpx solid #e0e0e0;
}

.message-input {
  flex: 1;
  height: 80rpx;
  background: #f5f5f5;
  border-radius: 40rpx;
  padding: 0 30rpx;
  font-size: 30rpx;
}

.send-btn {
  margin-left: 20rpx;
  width: 100rpx;
  height: 80rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #ffffff;
  border: none;
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
}

.send-btn[disabled] {
  opacity: 0.5;
}
</style>
