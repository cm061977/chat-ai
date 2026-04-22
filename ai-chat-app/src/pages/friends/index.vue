<template>
  <view class="friends-container">
    <view class="search-bar">
      <input v-model="searchText" class="search-input" placeholder="搜索好友..." />
      <button class="add-btn" @click="showAddFriend">+</button>
    </view>

    <view class="friends-list">
      <view 
        v-for="friend in filteredFriends" 
        :key="friend.id" 
        class="friend-item"
        @click="chatWithFriend(friend)"
      >
        <view class="friend-avatar">{{ friend.avatar ? '👤' : '👤' }}</view>
        <view class="friend-info">
          <view class="friend-header">
            <text class="friend-name">{{ friend.username }}</text>
            <view :class="['status-dot', friend.status]"></view>
          </view>
          <text class="last-message">{{ friend.lastMessage || '暂无消息' }}</text>
        </view>
        <view class="friend-meta">
          <text class="message-time">{{ formatTime(friend.lastMessageTime || 0) }}</text>
          <view v-if="friend.unreadCount > 0" class="unread-badge">
            {{ friend.unreadCount > 99 ? '99+' : friend.unreadCount }}
          </view>
        </view>
      </view>
    </view>

    <view v-if="filteredFriends.length === 0" class="empty-state">
      <text class="empty-text">暂无好友</text>
      <button class="add-friend-btn" @click="showAddFriend">添加好友</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useChatStore } from '@/stores'
import { formatTime } from '@/utils'
import type { Friend } from '@/types'

const chatStore = useChatStore()

const searchText = ref('')

const friends = computed(() => chatStore.friends)

const filteredFriends = computed(() => {
  if (!searchText.value) return friends.value
  return friends.value.filter(friend => 
    friend.username.includes(searchText.value)
  )
})

const showAddFriend = () => {
  uni.showModal({
    title: '添加好友',
    editable: true,
    placeholderText: '请输入好友 ID 或用户名',
    success: (res) => {
      if (res.confirm && res.content) {
        const newFriend: Friend = {
          id: Date.now().toString(),
          username: res.content,
          avatar: '',
          status: 'offline',
          lastMessage: '你好，我是新好友',
          lastMessageTime: Date.now(),
          unreadCount: 0
        }
        chatStore.addFriend(newFriend)
        uni.showToast({ title: '添加成功', icon: 'success' })
      }
    }
  })
}

const chatWithFriend = (friend: Friend) => {
  uni.showToast({ title: `与${friend.username}聊天`, icon: 'none' })
}

const deleteFriend = (friendId: string) => {
  uni.showModal({
    title: '删除好友',
    content: '确定要删除该好友吗？',
    success: (res) => {
      if (res.confirm) {
        chatStore.removeFriend(friendId)
        uni.showToast({ title: '已删除', icon: 'success' })
      }
    }
  })
}
</script>

<style scoped>
.friends-container {
  min-height: 100vh;
  background: #f5f5f5;
}

.search-bar {
  display: flex;
  align-items: center;
  padding: 20rpx;
  background: #ffffff;
  border-bottom: 1rpx solid #e0e0e0;
}

.search-input {
  flex: 1;
  height: 72rpx;
  background: #f5f5f5;
  border-radius: 36rpx;
  padding: 0 24rpx;
  font-size: 28rpx;
}

.add-btn {
  width: 72rpx;
  height: 72rpx;
  margin-left: 20rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #ffffff;
  border: none;
  border-radius: 50%;
  font-size: 40rpx;
  line-height: 72rpx;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.friends-list {
  padding: 20rpx;
}

.friend-item {
  display: flex;
  align-items: center;
  background: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
}

.friend-avatar {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  background: #e0e0e0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 50rpx;
  margin-right: 24rpx;
  flex-shrink: 0;
}

.friend-info {
  flex: 1;
  overflow: hidden;
}

.friend-header {
  display: flex;
  align-items: center;
  margin-bottom: 12rpx;
}

.friend-name {
  font-size: 32rpx;
  font-weight: bold;
  color: #333333;
  margin-right: 16rpx;
}

.status-dot {
  width: 20rpx;
  height: 20rpx;
  border-radius: 50%;
}

.status-dot.online { background: #52c41a; }
.status-dot.offline { background: #d9d9d9; }
.status-dot.busy { background: #faad14; }

.last-message {
  font-size: 26rpx;
  color: #999999;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.friend-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  margin-left: 20rpx;
}

.message-time {
  font-size: 22rpx;
  color: #ccc;
  margin-bottom: 8rpx;
}

.unread-badge {
  min-width: 36rpx;
  height: 36rpx;
  background: #ff4d4f;
  color: #ffffff;
  border-radius: 18rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22rpx;
  padding: 0 12rpx;
}

.empty-state {
  text-align: center;
  padding: 100rpx 40rpx;
}

.empty-text {
  display: block;
  font-size: 30rpx;
  color: #999999;
  margin-bottom: 40rpx;
}

.add-friend-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #ffffff;
  border: none;
  border-radius: 40rpx;
  padding: 20rpx 60rpx;
  font-size: 30rpx;
}
</style>
