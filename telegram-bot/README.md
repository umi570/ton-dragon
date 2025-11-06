# TON Dragon Telegram Bot

TON Dragon 的 Telegram Bot，提供签到、积分、推荐等功能。

## 功能特性

- ✅ 每日签到系统
- 💰 积分查询和管理
- 🎁 推荐奖励系统
- 🏆 积分排行榜
- 🎮 游戏功能（规划中）

## 安装

```bash
cd telegram-bot
npm install
```

## 配置

创建 `.env` 文件：

```env
TELEGRAM_BOT_TOKEN=your_bot_token_here
API_BASE_URL=http://localhost:3000
```

## 运行

### 开发模式

```bash
npm run dev
```

### 生产模式

```bash
npm start
```

## 可用命令

- `/start` - 开始使用
- `/checkin` - 每日签到
- `/points` - 查看积分
- `/referral` - 推荐奖励
- `/leaderboard` - 排行榜
- `/help` - 帮助信息

## 部署

### 使用 PM2

```bash
npm install -g pm2
pm2 start bot.js --name ton-dragon-bot
pm2 save
pm2 startup
```

### 使用 Docker

```bash
docker build -t ton-dragon-bot .
docker run -d --name ton-dragon-bot --env-file .env ton-dragon-bot
```

## 开发计划

- [ ] 连接后端 API
- [ ] 实现完整的签到逻辑
- [ ] 实现推荐系统
- [ ] 添加游戏功能
- [ ] 添加问答游戏
- [ ] 添加 Mini App 集成

## 许可证

MIT
