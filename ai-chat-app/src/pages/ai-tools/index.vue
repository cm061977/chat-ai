<template>
  <view class="tools-container">
    <view class="search-bar">
      <input v-model="searchText" class="search-input" placeholder="搜索 AI 工具..." />
    </view>

    <view class="category-tabs">
      <scroll-view scroll-x class="tab-scroll">
        <view 
          v-for="cat in categories" 
          :key="cat.id"
          :class="['tab-item', activeCategory === cat.id ? 'active' : '']"
          @click="activeCategory = cat.id"
        >
          {{ cat.name }}
        </view>
      </scroll-view>
    </view>

    <view class="tools-grid">
      <view 
        v-for="tool in filteredTools" 
        :key="tool.id" 
        class="tool-card"
        @click="useTool(tool)"
      >
        <view class="tool-icon">{{ tool.icon }}</view>
        <text class="tool-name">{{ tool.name }}</text>
        <text class="tool-desc">{{ tool.description }}</text>
        <view class="tool-meta">
          <text class="usage-count">{{ tool.usageCount }}次使用</text>
          <text class="category-tag">{{ getCategoryName(tool.category) }}</text>
        </view>
      </view>
    </view>

    <view v-if="filteredTools.length === 0" class="empty-state">
      <text class="empty-text">暂无相关工具</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useChatStore } from '@/stores'
import type { AITool } from '@/types'

const chatStore = useChatStore()

const searchText = ref('')
const activeCategory = ref<string>('all')

const categories = [
  { id: 'all', name: '全部' },
  { id: 'text', name: '文本' },
  { id: 'image', name: '图像' },
  { id: 'code', name: '代码' },
  { id: 'analysis', name: '分析' }
]

const tools = computed(() => chatStore.tools)

const filteredTools = computed(() => {
  return tools.value.filter(tool => {
    const matchSearch = !searchText.value || 
      tool.name.toLowerCase().includes(searchText.value.toLowerCase()) ||
      tool.description.includes(searchText.value)
    
    const matchCategory = activeCategory.value === 'all' || 
      tool.category === activeCategory.value
    
    return matchSearch && matchCategory
  })
})

const getCategoryName = (category: string): string => {
  const cat = categories.find(c => c.id === category)
  return cat ? cat.name : category
}

const useTool = (tool: AITool) => {
  uni.showModal({
    title: tool.name,
    content: `确定要使用"${tool.name}"吗？${tool.description}`,
    success: (res) => {
      if (res.confirm) {
        uni.showToast({ title: '工具已启动', icon: 'success' })
      }
    }
  })
}

const onPullDownRefresh = () => {
  setTimeout(() => {
    uni.stopPullDownRefresh()
  }, 1000)
}
</script>

<style scoped>
.tools-container {
  min-height: 100vh;
  padding: 20rpx;
  background: #f5f5f5;
}

.search-bar {
  margin-bottom: 20rpx;
}

.search-input {
  width: 100%;
  height: 80rpx;
  background: #ffffff;
  border-radius: 40rpx;
  padding: 0 30rpx;
  font-size: 28rpx;
}

.category-tabs {
  margin-bottom: 30rpx;
}

.tab-scroll {
  white-space: nowrap;
}

.tab-item {
  display: inline-block;
  padding: 16rpx 32rpx;
  margin-right: 20rpx;
  background: #ffffff;
  border-radius: 30rpx;
  font-size: 28rpx;
  color: #666666;
}

.tab-item.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #ffffff;
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
}

.tool-card {
  background: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.tool-icon {
  font-size: 80rpx;
  margin-bottom: 20rpx;
}

.tool-name {
  font-size: 30rpx;
  font-weight: bold;
  color: #333333;
  margin-bottom: 12rpx;
}

.tool-desc {
  font-size: 24rpx;
  color: #999999;
  margin-bottom: 20rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.tool-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.usage-count {
  font-size: 22rpx;
  color: #666666;
}

.category-tag {
  font-size: 20rpx;
  padding: 6rpx 16rpx;
  background: #f0f0f0;
  border-radius: 20rpx;
  color: #666666;
}

.empty-state {
  text-align: center;
  padding: 100rpx 0;
}

.empty-text {
  font-size: 30rpx;
  color: #999999;
}
</style>
