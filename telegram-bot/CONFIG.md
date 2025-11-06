# Telegram Bot 配置说明

## 环境变量

在 `telegram-bot` 目录下创建 `.env` 文件，包含以下配置：

```env
# Telegram Bot Token (从 @BotFather 获取)
TELEGRAM_BOT_TOKEN=your_bot_token_here

# 后端 API 地址
API_BASE_URL=http://localhost:3000

# 环境
NODE_ENV=development
```

## 获取 Bot Token

1. 在 Telegram 中搜索 @BotFather
2. 发送 `/newbot` 命令
3. 按照提示设置 Bot 名称和用户名
4. 获取 Bot Token
5. 将 Token 填入 `.env` 文件

## 配置 Bot

### 设置命令列表

发送给 @BotFather：

```
/setcommands
```

然后粘贴以下命令列表：

```
start - 开始使用
checkin - 每日签到
points - 查看积分
referral - 推荐奖励
leaderboard - 排行榜
help - 帮助信息
```

### 设置 Bot 描述

```
/setdescription
```

粘贴：

```
TON Dragon - 龙的传人，共创财富。14 亿代币，代表 14 亿龙的传人。东方巨龙在 TON 区块链上觉醒！
```

### 设置 Bot 简介

```
/setabouttext
```

粘贴：

```
TON Dragon Bot - 每日签到、积分系统、推荐奖励
```

## 运行 Bot

### 开发模式

```bash
cd telegram-bot
npm install
npm run dev
```

### 生产模式

```bash
npm start
```

## 部署

### 使用 PM2

```bash
npm install -g pm2
cd telegram-bot
pm2 start bot.js --name ton-dragon-bot
pm2 save
pm2 startup
```

### 使用 Docker

创建 `Dockerfile`：

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

CMD ["node", "bot.js"]
```

构建并运行：

```bash
docker build -t ton-dragon-bot .
docker run -d --name ton-dragon-bot --env-file .env ton-dragon-bot
```

## 测试

1. 在 Telegram 中搜索你的 Bot
2. 发送 `/start` 命令
3. 测试各个功能命令
4. 检查日志输出

## 故障排除

### Bot 无响应

- 检查 Token 是否正确
- 检查网络连接
- 查看日志输出

### API 连接失败

- 检查 API_BASE_URL 是否正确
- 确保后端服务正在运行
- 检查防火墙设置

### 命令不工作

- 检查命令格式是否正确
- 查看错误日志
- 确保数据库连接正常
