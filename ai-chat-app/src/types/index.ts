// 用户类型
export interface User {
  id: string
  username: string
  email: string
  avatar?: string
  createdAt: string
}

// 聊天消息类型
export interface ChatMessage {
  id: string
  userId: string
  content: string
  type: 'text' | 'image' | 'file'
  isUser: boolean
  timestamp: number
  status?: 'sending' | 'sent' | 'failed'
}

// AI工具类型
export interface AITool {
  id: string
  name: string
  description: string
  icon: string
  category: 'text' | 'image' | 'code' | 'analysis'
  usageCount: number
}

// 好友类型
export interface Friend {
  id: string
  username: string
  avatar?: string
  status: 'online' | 'offline' | 'busy'
  lastMessage?: string
  lastMessageTime?: number
  unreadCount: number
}

// 支付订单类型
export interface PaymentOrder {
  id: string
  title: string
  amount: number
  status: 'pending' | 'paid' | 'failed' | 'refunded'
  createdAt: string
  paidAt?: string
}

// API响应类型
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}
