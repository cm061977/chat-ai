# AI聊天助手 - UniApp多端应用

基于 UniApp + Vue3 + TypeScript 开发的AI聊天及工具应用，支持**微信小程序**、**APP**(iOS/Android)和**H5**三端运行。

## 🚀 功能特性

### 核心功能
- **AI聊天**: 智能对话、消息历史记录、打字动画效果
- **AI工具集**: 多种AI工具分类展示、工具使用界面
- **好友系统**: 添加好友、好友列表、在线状态显示
- **支付中心**: 余额充值、订单管理、多平台支付支持

### 多端支持
- ✅ **微信小程序**: 支持微信登录、微信支付
- ✅ **APP**: 支持iOS和Android，包含一键登录、原生支付
- ✅ **H5**: 响应式设计，支持移动端浏览器

## 📦 技术栈

- **框架**: UniApp (Vue3)
- **语言**: TypeScript
- **状态管理**: Pinia
- **构建工具**: Vite
- **UI**: 原生组件 + 自定义样式

## 🛠️ 快速开始

### 环境要求

- Node.js >= 16.0.0
- HBuilderX (推荐，用于编译小程序和APP)
- 微信开发者工具 (用于调试小程序)
- Android Studio / Xcode (用于打包APP，可选)

### 安装依赖

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

### 开发运行

#### H5开发模式
```bash
npm run dev:h5
# 访问 http://localhost:5173
```

#### 微信小程序开发
```bash
npm run dev:mp-weixin
```
然后在微信开发者工具中导入 `dist/dev/mp-weixin` 目录

#### APP开发模式
```bash
npm run dev:app
```
使用HBuilderX运行到模拟器或真机

### 生产构建

#### H5生产构建
```bash
npm run build:h5
# 输出到 dist/build/h5
```

#### 微信小程序生产构建
```bash
npm run build:mp-weixin
# 输出到 dist/build/mp-weixin
```

#### APP生产构建
```bash
npm run build:app
# 使用HBuilderX进行云打包或本地打包
```

## 📁 项目结构

```
ai-chat-app/
├── src/
│   ├── pages/           # 页面目录
│   │   ├── login/       # 登录页
│   │   ├── register/    # 注册页
│   │   ├── ai-chat/     # AI聊天页
│   │   ├── ai-tools/    # AI工具页
│   │   ├── friends/     # 好友列表页
│   │   └── payment/     # 支付中心页
│   ├── components/      # 公共组件
│   ├── stores/          # Pinia状态管理
│   ├── utils/           # 工具函数
│   │   ├── request.ts   # 请求封装（多端适配）
│   │   └── index.ts     # 通用工具
│   ├── types/           # TypeScript类型定义
│   ├── static/          # 静态资源
│   ├── App.vue          # 应用入口（多端适配）
│   ├── main.ts          # 入口文件
│   ├── manifest.json    # 应用配置（多端配置）
│   └── pages.json       # 页面路由配置
├── .env                 # 环境变量
├── .env.development     # 开发环境变量
├── .env.production      # 生产环境变量
├── vite.config.ts       # Vite配置
├── tsconfig.json        # TypeScript配置
└── package.json         # 项目依赖
```

## ⚙️ 配置说明

### 环境变量

编辑 `.env.development` 和 `.env.production`:

```env
# API基础地址
VITE_API_BASE_URL=http://localhost:3000/api

# 应用标题
VITE_APP_TITLE=AI聊天助手

# 是否开启调试
VITE_DEBUG=true
```

### 小程序配置

在 `src/manifest.json` 中配置小程序AppID:

```json
{
  "mp-weixin": {
    "appid": "你的小程序AppID",
    "setting": {
      "urlCheck": false,
      "es6": true,
      "postcss": true,
      "minified": true
    }
  }
}
```

### APP配置

在 `src/manifest.json` 中配置APP相关权限和模块:

```json
{
  "app-plus": {
    "modules": {
      "Payment": {},
      "Share": {}
    },
    "distribute": {
      "android": {
        "permissions": [...]
      },
      "ios": {
        "privacyDescription": {
          "NSPhotoLibraryUsageDescription": "用于选择图片发送消息"
        }
      }
    }
  }
}
```

## 💳 支付功能说明

### 微信小程序支付
- 使用 `uni.requestPayment` 调用微信支付
- 需要后端生成支付参数

### APP支付
- 支持微信支付、支付宝
- 需要在HBuilderX中配置相应SDK

### H5支付
- 跳转到支付页面完成支付
- 支持第三方支付平台

## 🔐 登录认证

### 多端登录策略
- **小程序**: 微信静默登录 + 账号密码登录
- **APP**: 一键登录 + 账号密码登录
- **H5**: 账号密码登录 + Token持久化

## 📱 多端适配技巧

项目中使用了条件编译来适配不同平台:

```typescript
// #ifdef MP-WEIXIN
// 微信小程序特有代码
// #endif

// #ifdef APP-PLUS
// APP特有代码
// #endif

// #ifdef H5
// H5特有代码
// #endif
```

## 🎨 UI设计规范

- **主色调**: #667eea (渐变到 #764ba2)
- **字体**: 系统默认字体
- **圆角**: 12rpx - 16rpx
- **阴影**: 轻微阴影提升层次感

## 📝 开发注意事项

1. **跨域问题**: H5开发时配置代理解决跨域
2. **安全区域**: APP端注意适配刘海屏和底部安全区
3. **图片路径**: 使用相对路径或绝对路径 `/static/xxx`
4. **API请求**: 统一使用封装的 `request` 和 `api` 方法
5. **状态管理**: 使用Pinia管理全局状态

## 🚢 部署发布

### H5部署
将 `dist/build/h5` 目录部署到任意Web服务器

### 小程序发布
1. 在微信开发者工具中上传代码
2. 登录小程序后台提交审核

### APP发布
1. 使用HBuilderX云打包或本地打包
2. 提交到应用市场

## 📄 License

MIT License

---

**技术支持**: 如有问题请提交Issue或联系开发团队
