# TON Dragon Telegram Mini App

TON Dragon 的 Telegram Mini App，提供龙的养成游戏、挖矿游戏等功能。

## 功能特性

- 🐉 龙的养成游戏
  - 领养龙蛋
  - 喂食和训练
  - 战斗系统
  - NFT 繁殖

- ⛏️ 挖矿游戏
  - 点击挖矿
  - 自动挖矿
  - 升级系统
  - 公会系统

- 💰 TON Connect 集成
  - 钱包连接
  - 代币余额查看
  - 交易功能

## 技术栈

- React 18
- TypeScript
- Vite
- Telegram Web App SDK
- TON Connect UI

## 开发

### 安装依赖

\`\`\`bash
cd telegram-mini-app
npm install
\`\`\`

### 本地开发

\`\`\`bash
npm run dev
\`\`\`

### 构建

\`\`\`bash
npm run build
\`\`\`

## 部署

### 1. 构建应用

\`\`\`bash
npm run build
\`\`\`

### 2. 部署到静态托管

可以部署到：
- GitHub Pages
- Vercel
- Netlify
- Cloudflare Pages

### 3. 在 BotFather 中配置

1. 发送 `/newapp` 给 @BotFather
2. 选择你的 Bot
3. 输入应用名称
4. 输入应用描述
5. 上传应用图标
6. 输入部署的 URL

## 目录结构

\`\`\`
telegram-mini-app/
├── src/
│   ├── components/      # React 组件
│   ├── pages/          # 页面组件
│   ├── hooks/          # 自定义 Hooks
│   ├── utils/          # 工具函数
│   ├── App.tsx         # 主应用组件
│   └── main.tsx        # 入口文件
├── public/             # 静态资源
├── package.json
├── tsconfig.json
└── vite.config.ts
\`\`\`

## 开发计划

- [ ] 实现基础框架
- [ ] 集成 Telegram Web App SDK
- [ ] 集成 TON Connect
- [ ] 实现龙的养成游戏
- [ ] 实现挖矿游戏
- [ ] 添加动画和音效
- [ ] 优化性能

## 注意事项

1. Mini App 必须通过 HTTPS 访问
2. 需要在 BotFather 中配置应用
3. 测试时可以使用 Telegram 的开发者工具
4. 注意移动端适配

## 许可证

MIT
