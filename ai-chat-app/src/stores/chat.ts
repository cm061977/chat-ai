import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { ChatMessage, AITool, Friend, PaymentOrder } from '@/types'
import { v4 as uuidv4 } from 'uuid'

export const useChatStore = defineStore('chat', () => {
  const messages = ref<ChatMessage[]>([])
  const isTyping = ref(false)
  const tools = ref<AITool[]>([
    {
      id: '1',
      name: '文本生成',
      description: 'AI智能文本创作助手',
      icon: '📝',
      category: 'text',
      usageCount: 1234
    },
    {
      id: '2',
      name: '图像生成',
      description: 'AI绘画与图像处理',
      icon: '🎨',
      category: 'image',
      usageCount: 856
    },
    {
      id: '3',
      name: '代码助手',
      description: '编程辅助与代码审查',
      icon: '💻',
      category: 'code',
      usageCount: 2341
    },
    {
      id: '4',
      name: '数据分析',
      description: '智能数据分析与洞察',
      icon: '📊',
      category: 'analysis',
      usageCount: 567
    }
  ])
  
  const friends = ref<Friend[]>([
    {
      id: '1',
      username: '张三',
      avatar: '/static/avatars/avatar1.png',
      status: 'online',
      lastMessage: '你好，在吗？',
      lastMessageTime: Date.now() - 300000,
      unreadCount: 2
    },
    {
      id: '2',
      username: '李四',
      avatar: '/static/avatars/avatar2.png',
      status: 'offline',
      lastMessage: '明天见',
      lastMessageTime: Date.now() - 86400000,
      unreadCount: 0
    },
    {
      id: '3',
      username: '王五',
      avatar: '/static/avatars/avatar3.png',
      status: 'busy',
      lastMessage: '好的',
      lastMessageTime: Date.now() - 172800000,
      unreadCount: 1
    }
  ])
  
  const orders = ref<PaymentOrder[]>([])

  function addMessage(content: string, isUser: boolean) {
    const message: ChatMessage = {
      id: uuidv4(),
      userId: isUser ? 'current' : 'ai',
      content,
      type: 'text',
      isUser,
      timestamp: Date.now(),
      status: 'sent'
    }
    messages.value.push(message)
    return message
  }

  function clearMessages() {
    messages.value = []
  }

  function setTyping(typing: boolean) {
    isTyping.value = typing
  }

  function addFriend(friend: Friend) {
    friends.value.unshift(friend)
  }

  function removeFriend(friendId: string) {
    friends.value = friends.value.filter(f => f.id !== friendId)
  }

  function updateFriendStatus(friendId: string, status: Friend['status']) {
    const friend = friends.value.find(f => f.id === friendId)
    if (friend) {
      friend.status = status
    }
  }

  function addOrder(order: PaymentOrder) {
    orders.value.unshift(order)
  }

  return {
    messages,
    isTyping,
    tools,
    friends,
    orders,
    addMessage,
    clearMessages,
    setTyping,
    addFriend,
    removeFriend,
    updateFriendStatus,
    addOrder
  }
})
