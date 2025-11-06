const TelegramBot = require('node-telegram-bot-api');
const axios = require('axios');

// 从环境变量获取配置
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || 'YOUR_BOT_TOKEN';
const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';

// 创建 bot 实例
const bot = new TelegramBot(BOT_TOKEN, { polling: true });

console.log('🐉 TON Dragon Bot is running...');

// 欢迎消息
bot.onText(/\/start(.*)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const referralCode = match[1]?.trim();
  const userId = msg.from.id;
  const username = msg.from.username;
  const firstName = msg.from.first_name;

  const welcomeMessage = `
🐉 欢迎来到龙的家族！Welcome to the Dragon Family!

你已加入 14 亿龙的传人大家庭！
You've joined the family of 1.4 billion dragons!

🐉 TON Dragon 是什么？
14 亿代币，代表 14 亿龙的传人
1.4 billion tokens representing 1.4 billion descendants of the dragon

🐉 为什么是龙？
龙是中华民族的图腾，象征力量、智慧、团结
The dragon is our totem, symbolizing power, wisdom, and unity

🐉 我们的使命？
让东方巨龙在区块链上腾飞，共创财富
Let the Eastern Dragon rise on blockchain, create wealth together

📊 代币信息:
• 总量: 1,400,000,000 DRAGON
• 象征: 14 亿龙的传人
• 每个币都代表一个龙的传人！

🎮 可用命令:
/checkin - 每日签到
/points - 查看积分
/referral - 推荐奖励
/leaderboard - 排行榜
/help - 帮助信息

龙的传人，一起腾飞！🔥
Descendants of the Dragon, Rise Together! 🚀
  `;

  await bot.sendMessage(chatId, welcomeMessage);

  // 如果有推荐码，记录推荐关系
  if (referralCode) {
    console.log(`User ${userId} referred by code: ${referralCode}`);
    // TODO: 调用 API 记录推荐关系
  }
});

// 每日签到
bot.onText(/\/checkin/, async (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;

  try {
    // TODO: 调用后端 API 进行签到
    // const response = await axios.post(`${API_BASE_URL}/api/checkin`, {
    //   telegramId: userId.toString(),
    // });

    const message = `
✅ 签到成功！

🎁 获得积分: 10
📅 连续签到: 1 天
💰 当前积分: 10

连续签到奖励:
• 7 天: 额外 100 积分
• 30 天: 额外 500 积分

明天记得继续签到哦！🐉
    `;

    await bot.sendMessage(chatId, message);
  } catch (error) {
    console.error('Checkin error:', error);
    await bot.sendMessage(chatId, '❌ 签到失败，请稍后重试');
  }
});

// 查看积分
bot.onText(/\/points/, async (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;

  try {
    // TODO: 调用后端 API 获取积分
    const message = `
💰 你的积分信息

当前余额: 0 积分
累计获得: 0 积分
累计消费: 0 积分

获取积分方式:
• 每日签到: 10 积分
• 推荐好友: 10,000 积分
• 完成任务: 更多积分

使用 /checkin 立即签到！🐉
    `;

    await bot.sendMessage(chatId, message);
  } catch (error) {
    console.error('Points error:', error);
    await bot.sendMessage(chatId, '❌ 获取积分失败，请稍后重试');
  }
});

// 推荐系统
bot.onText(/\/referral/, async (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;

  try {
    // TODO: 生成推荐链接
    const referralLink = `https://t.me/TONDragonBot?start=${userId}`;
    
    const message = `
🎁 邀请好友，共享奖励！

你的专属推荐链接:
${referralLink}

奖励规则:
• 你邀请 1 人: 10,000 DRAGON
• 被邀请人: 5,000 DRAGON
• 邀请 10 人: 额外 50,000 DRAGON

当前推荐人数: 0
待领取奖励: 0 DRAGON

分享给更多朋友，一起腾飞！🐉
    `;

    await bot.sendMessage(chatId, message);
  } catch (error) {
    console.error('Referral error:', error);
    await bot.sendMessage(chatId, '❌ 获取推荐信息失败，请稍后重试');
  }
});

// 排行榜
bot.onText(/\/leaderboard/, async (msg) => {
  const chatId = msg.chat.id;

  try {
    // TODO: 调用后端 API 获取排行榜
    const message = `
🏆 积分排行榜 TOP 10

1. 🥇 用户1 - 10,000 积分
2. 🥈 用户2 - 8,000 积分
3. 🥉 用户3 - 6,000 积分
4. 用户4 - 5,000 积分
5. 用户5 - 4,000 积分
6. 用户6 - 3,000 积分
7. 用户7 - 2,000 积分
8. 用户8 - 1,500 积分
9. 用户9 - 1,000 积分
10. 用户10 - 500 积分

继续努力，冲上榜单！🐉
    `;

    await bot.sendMessage(chatId, message);
  } catch (error) {
    console.error('Leaderboard error:', error);
    await bot.sendMessage(chatId, '❌ 获取排行榜失败，请稍后重试');
  }
});

// 帮助信息
bot.onText(/\/help/, async (msg) => {
  const chatId = msg.chat.id;

  const helpMessage = `
🐉 TON Dragon Bot 帮助

可用命令:
/start - 开始使用
/checkin - 每日签到
/points - 查看积分
/referral - 推荐奖励
/leaderboard - 排行榜
/help - 帮助信息

积分系统:
• 每日签到获得积分
• 推荐好友获得积分
• 积分可兑换 DRAGON 代币

推荐系统:
• 邀请好友加入
• 双方都获得奖励
• 邀请越多奖励越多

游戏系统:
• 养成你的龙
• 完成任务升级
• 获得更多奖励

官方链接:
🌐 Website: https://tondragon.com
🐦 Twitter: @TONDragon
💬 Telegram: @TONDragon

龙的传人，共创财富！🚀
  `;

  await bot.sendMessage(chatId, helpMessage);
});

// 错误处理
bot.on('polling_error', (error) => {
  console.error('Polling error:', error);
});

// 优雅退出
process.on('SIGINT', () => {
  console.log('Bot is shutting down...');
  bot.stopPolling();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('Bot is shutting down...');
  bot.stopPolling();
  process.exit(0);
});
