# TON Dragon 智能合约部署指南

## 使用 TON Minter 部署（推荐）

### 准备工作

1. **安装 Tonkeeper 钱包**
   - 下载：https://tonkeeper.com/
   - 创建钱包并备份助记词
   - 确保钱包在主网模式

2. **准备资金**
   - 至少 1 TON（部署费用约 0.5 TON）
   - 推荐准备 2-3 TON（包含测试交易）

3. **准备 Logo**
   - 尺寸：256x256 像素
   - 格式：PNG 或 JPG
   - 上传到 CDN 或 GitHub Pages
   - 获取 HTTPS URL

### 部署步骤

#### 1. 访问 TON Minter

```
URL: https://minter.ton.org/
```

⚠️ 确保 URL 正确，避免钓鱼网站

#### 2. 连接钱包

- 点击 "Connect Wallet"
- 选择 Tonkeeper
- 确认连接
- 验证地址和余额显示正确

#### 3. 填写代币信息

```
Name (名称):
TON Dragon

Symbol (符号):
DRAGON

Amount (总量):
1400000000
⚠️ 注意：9个零，不要多也不要少

Decimals (小数位):
9
⚠️ 保持默认，不要修改

Description (描述):
TON Dragon - Descendants of the Dragon, United in Wealth. 1.4 billion tokens representing 1.4 billion Chinese people, the descendants of the dragon. The Eastern Dragon rises on TON blockchain. A community-driven movement for shared prosperity, inspired by the dragon spirit of power, wisdom, and unity. Join the Dragon Family! 14亿代币，代表14亿龙的传人。东方巨龙崛起，共创财富！

Logo URL:
[粘贴你的 Logo URL]
```

#### 4. 最后检查

⚠️ 部署后无法修改，仔细检查：

- [ ] 名称拼写正确
- [ ] 符号正确
- [ ] 数量正确（1,400,000,000 = 14亿）
- [ ] Logo URL 可访问
- [ ] 描述完整

#### 5. 部署

- 点击 "Deploy Jetton"
- 在 Tonkeeper 中确认交易
- 等待 10-30 秒
- 看到 "Success!" 消息

#### 6. 保存信息

⚠️ 立即保存以下信息（至少 3 个备份）：

```
Jetton Master Address:
[复制并保存]

Transaction Hash:
[复制并保存]

部署时间:
[记录日期和时间]
```

### 验证部署

#### TON Scan 验证

1. 访问：https://tonscan.org/
2. 搜索你的合约地址
3. 检查：
   - Name: TON Dragon ✓
   - Symbol: DRAGON ✓
   - Total Supply: 1,400,000,000 ✓
   - Logo 显示正确 ✓

#### Tonkeeper 验证

1. 打开 Tonkeeper
2. 刷新钱包
3. 检查：
   - 看到 TON Dragon ✓
   - 余额: 1,400,000,000 ✓
   - Logo 显示正确 ✓

## 添加流动性

### 使用 DeDust

1. 访问：https://dedust.io/
2. 选择 Pools → Add Liquidity
3. 选择 DRAGON + TON
4. 输入数量：
   - DRAGON: 280,000,000 (20%)
   - TON: 200
5. 确认添加

### 推荐方案

**保守启动（200 TON）：**
```
投入流动性: 200 TON
配对 DRAGON: 280,000,000 (2.8亿，20%)

初始价格: 1 DRAGON = 0.000000714 TON
初始市值: ~$4,000
```

**稳健启动（500 TON）：**
```
投入流动性: 500 TON
配对 DRAGON: 350,000,000 (3.5亿，25%)

初始价格: 1 DRAGON = 0.00000143 TON
初始市值: ~$8,000
```

## 部署后操作

### 立即执行

- [ ] 更新所有文档中的合约地址
- [ ] 更新 README.md
- [ ] 更新社交媒体简介
- [ ] 保存合约地址到多个地方

### 1-24 小时内

- [ ] 准备流动性（200-500 TON）
- [ ] 访问 DeDust.io
- [ ] 添加 DRAGON/TON 流动性
- [ ] 发布公告

### 1 周内

- [ ] 申请 CoinMarketCap
- [ ] 申请 CoinGecko
- [ ] 开始社区建设
- [ ] 执行营销计划

## 常见问题

### 钱包连接失败
```
→ 刷新页面
→ 清除缓存
→ 尝试其他浏览器
→ 检查 Tonkeeper 是否最新版本
```

### 交易失败
```
→ 检查余额是否充足
→ 等待几分钟后重试
→ 检查网络状态
→ 确保在主网模式
```

### 代币未显示
```
→ 等待 1-5 分钟
→ 下拉刷新 Tonkeeper
→ 重启 Tonkeeper 应用
→ 手动添加代币（输入合约地址）
```

### Logo 不显示
```
→ 检查 URL 是否正确
→ 确保是 HTTPS
→ 等待 10-30 分钟
→ 清除缓存
```

## 成本估算

```
部署费用: ~0.5 TON (~$2)
测试交易: ~0.1 TON (~$0.4)
余量: ~0.4 TON (~$1.6)
---
最低需要: 1 TON (~$4)
推荐准备: 2-3 TON (~$8-12)
```

## 重要提醒

1. 部署后无法修改代币信息
2. 仔细检查所有信息
3. 保存好合约地址（多处备份）
4. 不要分享助记词给任何人
5. 使用官方网站（避免钓鱼）

## 成功标志

- ✅ 合约成功部署
- ✅ TON Scan 显示正确
- ✅ Tonkeeper 显示代币
- ✅ Logo 正确显示
- ✅ 余额正确（14亿）
- ✅ 合约地址已保存
- ✅ 准备添加流动性

---

**🐉 准备好了吗？开始部署东方巨龙！** 🚀
