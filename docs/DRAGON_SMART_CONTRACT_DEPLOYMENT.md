# 🔧 TON Dragon 智能合约部署详细计划

## 完整的技术部署方案

---

## 📋 目录

1. [部署方式选择](#部署方式选择)
2. [方案 A: TON Minter 部署（推荐）](#方案-a-ton-minter-部署推荐)
3. [方案 B: 自定义合约部署（高级）](#方案-b-自定义合约部署高级)
4. [合约验证](#合约验证)
5. [安全检查](#安全检查)
6. [部署后配置](#部署后配置)
7. [故障排除](#故障排除)

---

## 🎯 部署方式选择

### 方案对比

| 特性 | TON Minter | 自定义合约 |
|------|-----------|-----------|
| 难度 | ⭐ 简单 | ⭐⭐⭐⭐⭐ 困难 |
| 时间 | 5 分钟 | 数小时-数天 |
| 成本 | ~0.5 TON | ~1-2 TON |
| 安全性 | ⭐⭐⭐⭐⭐ 最高 | ⭐⭐⭐ 取决于代码 |
| 可定制性 | ⭐⭐ 有限 | ⭐⭐⭐⭐⭐ 完全 |
| 需要编程 | ❌ 不需要 | ✅ 需要 |
| 推荐度 | ⭐⭐⭐⭐⭐ | ⭐⭐ |

### 推荐方案

```
对于 TON Dragon 项目：

✅ 推荐使用 TON Minter（方案 A）

理由：
1. 官方标准 Jetton 合约
2. 经过充分审计和测试
3. 部署简单快速
4. 安全性最高
5. 社区认可度高
6. 交易所兼容性好
7. 不需要编程知识

除非有特殊需求，否则使用 TON Minter 是最佳选择。
```

---

## 🚀 方案 A: TON Minter 部署（推荐）

### 技术原理

```
TON Minter 使用标准 Jetton 合约:
- 符合 TEP-74 标准
- 主合约 (Jetton Master)
- 钱包合约 (Jetton Wallet)
- 自动化部署流程
```

### 详细步骤

#### 步骤 1: 准备工作

```bash
前置条件检查：

1. Tonkeeper 钱包
   - 已安装 ✓
   - 已备份助记词 ✓
   - 在主网模式 ✓

2. 资金准备
   - 至少 1 TON（部署费用 ~0.5 TON + 余量）
   - 推荐 2-3 TON（包含测试交易）

3. 资料准备
   - Logo 已上传并获得 URL ✓
   - 代币信息已确认 ✓
   - 描述文案已准备 ✓
```

#### 步骤 2: 访问 TON Minter

```
URL: https://minter.ton.org/

注意事项：
⚠️ 确保 URL 正确（没有 testnet 参数）
⚠️ 使用官方网站，避免钓鱼网站
⚠️ 检查浏览器地址栏的锁图标（HTTPS）
```

#### 步骤 3: 连接钱包

```
操作流程：

1. 点击 "Connect Wallet" 按钮
   位置：页面右上角

2. 选择钱包类型
   - Tonkeeper（推荐）
   - TON Wallet
   - OpenMask
   - 其他支持的钱包

3. 确认连接
   桌面版：
   - Tonkeeper 扩展会弹出
   - 点击 "Connect"
   - 确认网站权限

   移动版：
   - 显示二维码
   - 用手机 Tonkeeper 扫码
   - 确认连接

4. 验证连接
   - 页面显示你的钱包地址
   - 显示 TON 余额
   - 连接状态为 "Connected"
```

#### 步骤 4: 填写代币信息

```
表单字段详解：

1. Name (代币名称)
   输入: TON Dragon
   
   要求:
   - 最多 32 个字符
   - 可以包含空格
   - 大小写敏感
   
   注意:
   ⚠️ 部署后无法修改
   ⚠️ 仔细检查拼写

2. Symbol (代币符号)
   输入: DRAGON
   
   要求:
   - 通常 3-5 个字符
   - 建议全大写
   - 不包含空格
   
   注意:
   ⚠️ 这是交易所显示的符号
   ⚠️ 部署后无法修改

3. Amount (总供应量)
   输入: 1400000000
   
   要求:
   - 纯数字
   - 不要使用逗号或空格
   - 这是实际数量（不包含小数位）
   
   计算:
   14 亿 = 1,400,000,000
   
   注意:
   ⚠️ 仔细数零的个数（9个零）
   ⚠️ 部署后无法修改
   ⚠️ 这是最大供应量

4. Decimals (小数位数)
   默认: 9
   
   说明:
   - 通常保持默认值 9
   - 与 TON 的小数位一致
   - 影响显示精度
   
   注意:
   ⚠️ 不建议修改
   ⚠️ 部署后无法修改

5. Description (描述)
   输入:
   TON Dragon - Descendants of the Dragon, United in Wealth. 1.4 billion tokens representing 1.4 billion Chinese people, the descendants of the dragon. The Eastern Dragon rises on TON blockchain. A community-driven movement for shared prosperity, inspired by the dragon spirit of power, wisdom, and unity. Join the Dragon Family! 14亿代币，代表14亿龙的传人。东方巨龙崛起，共创财富！
   
   要求:
   - 最多 256 个字符
   - 可以包含中英文
   - 简洁明了
   
   注意:
   ⚠️ 这会显示在区块浏览器
   ⚠️ 部署后可能无法修改

6. Logo URL (Logo 链接)
   输入: https://umi570.github.io/tondoge-assets/dragon-logo.png
   （替换为你的实际 URL）
   
   要求:
   - 必须是 HTTPS
   - 必须是直接图片链接
   - 推荐 256x256 像素
   - 支持 PNG, JPG, SVG
   
   测试:
   - 在浏览器中打开 URL
   - 确保图片正常显示
   - 检查图片大小和质量
   
   注意:
   ⚠️ URL 必须永久有效
   ⚠️ 建议使用 CDN 或 GitHub Pages
```

#### 步骤 5: 最后检查

```
部署前检查清单：

信息核对：
□ Name: TON Dragon ✓
□ Symbol: DRAGON ✓
□ Amount: 1400000000 ✓
  （检查：1,400,000,000 = 14亿）
□ Decimals: 9 ✓
□ Description: 正确完整 ✓
□ Logo URL: 可访问 ✓

钱包检查：
□ 钱包已连接 ✓
□ 余额充足（≥ 1 TON）✓
□ 在主网模式 ✓

心理准备：
□ 理解部署后无法修改 ✓
□ 准备好支付 Gas 费 ✓
□ 已保存所有信息 ✓
```

#### 步骤 6: 部署合约

```
部署流程：

1. 点击 "Deploy Jetton" 按钮
   位置：表单底部

2. 预览信息
   - TON Minter 会显示摘要
   - 再次检查所有信息
   - 确认无误

3. Tonkeeper 确认
   弹出窗口显示：
   - 交易类型: Deploy Contract
   - Gas 费用: ~0.5 TON
   - 目标地址: TON Minter 合约
   
   操作：
   - 仔细查看费用
   - 点击 "Confirm" 确认
   - 等待签名

4. 等待确认
   - 显示 "Processing..." 或加载动画
   - 通常需要 10-30 秒
   - 不要关闭页面
   - 不要刷新浏览器

5. 部署成功
   显示：
   - ✅ Success!
   - Jetton Master Address
   - 交易哈希
   - 查看链接
```

#### 步骤 7: 保存合约信息

```
⚠️ 非常重要！立即保存以下信息：

1. Jetton Master Address（主合约地址）
   格式: EQAa...xyz（长字符串）
   
   保存方式：
   - 复制到记事本
   - 截图保存
   - 发送给自己（邮件/Telegram）
   - 保存到密码管理器
   - 至少 3 个备份！

2. Transaction Hash（交易哈希）
   格式: abc123...xyz
   
   用途：
   - 验证部署
   - 查询交易详情
   - 故障排查

3. 部署时间
   记录：
   - 日期和时间
   - 时区
   
4. 部署账户
   记录：
   - 钱包地址
   - 余额快照

保存模板：
---
TON Dragon 部署信息

部署时间: 2025-10-24 14:30:00 UTC+8
网络: TON Mainnet

Jetton Master Address:
EQAa...xyz

Transaction Hash:
abc123...xyz

部署钱包:
UQAb...xyz

初始余额: 1,400,000,000 DRAGON

备注: 
- Logo URL: https://...
- 部署费用: 0.5 TON
---
```

---

## 🔬 方案 B: 自定义合约部署（高级）

### ⚠️ 警告

```
此方案仅适合有以下需求的高级用户：
- 需要自定义功能（如反巨鲸机制）
- 需要特殊的代币经济学
- 有 FunC/Tact 编程经验
- 理解智能合约安全

对于 TON Dragon 项目：
❌ 不推荐使用此方案
✅ 推荐使用 TON Minter（方案 A）

原因：
1. 标准 Jetton 已满足需求
2. 反巨鲸可以通过社区规则实现
3. 自定义合约风险高
4. 审计成本高
5. 交易所兼容性问题
```

### 技术栈

```
编程语言：
- FunC（TON 原生语言）
- Tact（高级语言，编译为 FunC）

开发工具：
- TON CLI
- Blueprint（开发框架）
- ton-compiler
- Sandbox（测试环境）

测试工具：
- TON Testnet
- Sandbox
- Jest（单元测试）
```

### 自定义功能示例

#### 1. 反巨鲸机制

```func
;; FunC 伪代码示例
;; 注意：这只是概念示例，实际代码更复杂

const int MAX_WALLET_PERCENT = 5; ;; 0.5% = 5/1000

() check_whale_limit(int amount, int total_supply) impure {
    int max_amount = total_supply * MAX_WALLET_PERCENT / 1000;
    throw_if(100, amount > max_amount); ;; 超过限制则抛出异常
}

() transfer(slice to_address, int amount) impure {
    int total_supply = get_total_supply();
    int current_balance = get_balance(to_address);
    int new_balance = current_balance + amount;

    check_whale_limit(new_balance, total_supply);

    ;; 执行转账
    do_transfer(to_address, amount);
}
```

#### 2. 持有时间奖励

```func
;; 持有时间追踪
() track_holding_time(slice address, int amount) impure {
    int current_time = now();

    ;; 保存持有开始时间
    set_holding_start(address, current_time);

    ;; 计算奖励
    int holding_duration = current_time - get_holding_start(address);

    if (holding_duration > 30 * 24 * 3600) { ;; 30天
        int reward = calculate_reward(amount, holding_duration);
        mint_reward(address, reward);
    }
}
```

### 部署流程（高级）

```bash
# 1. 安装依赖
npm install -g @ton/blueprint
npm install -g ton

# 2. 创建项目
blueprint create dragon-token

# 3. 编写合约
cd dragon-token
# 编辑 contracts/DragonToken.fc 或 .tact

# 4. 编译合约
npm run build

# 5. 测试合约
npm run test

# 6. 部署到测试网
npm run deploy:testnet

# 7. 验证功能
# 测试所有功能

# 8. 审计合约
# 找专业审计公司

# 9. 部署到主网
npm run deploy:mainnet

# 10. 验证部署
# 在 TON Scan 验证
```

### 成本估算

```
开发成本：
- 开发时间: 40-80 小时
- 开发者费用: $2,000-$10,000

审计成本：
- 专业审计: $5,000-$20,000
- 社区审计: $500-$2,000

部署成本：
- 测试网测试: 免费
- 主网部署: 1-2 TON
- 测试交易: 0.5-1 TON

总成本: $7,500-$32,000+
```

### 风险评估

```
技术风险：
⚠️ 合约漏洞
⚠️ 逻辑错误
⚠️ 安全问题
⚠️ Gas 优化不足

运营风险：
⚠️ 交易所不认可
⚠️ 钱包兼容性问题
⚠️ 社区信任度低
⚠️ 审计成本高

时间风险：
⚠️ 开发周期长
⚠️ 测试时间长
⚠️ 审计等待时间
⚠️ 错过市场时机
```

### 结论

```
对于 TON Dragon 项目：

❌ 不推荐自定义合约

理由：
1. 成本太高（$7,500+）
2. 风险太大
3. 时间太长（数周-数月）
4. 标准合约已足够

替代方案：
✅ 使用 TON Minter 部署标准 Jetton
✅ 通过社区规则实现反巨鲸
✅ 通过链下系统实现奖励
✅ 快速上线，快速迭代

如果未来确实需要自定义功能：
- 先用标准合约启动
- 积累资金和社区
- 再考虑升级或迁移
```

---

## 🔍 合约验证

### 步骤 1: TON Scan 验证

```
1. 访问 TON Scan
   URL: https://tonscan.org/

2. 搜索合约地址
   - 粘贴 Jetton Master Address
   - 点击搜索

3. 验证信息
   检查项：
   □ Contract Type: Jetton Master ✓
   □ Name: TON Dragon ✓
   □ Symbol: DRAGON ✓
   □ Total Supply: 1,400,000,000 ✓
   □ Decimals: 9 ✓
   □ Logo: 正确显示 ✓
   □ Description: 完整 ✓

4. 检查交易
   - 查看 "Transactions" 标签
   - 应该有部署交易
   - 状态: Success ✓

5. 检查持有者
   - 查看 "Holders" 标签
   - 应该显示你的钱包
   - 余额: 1,400,000,000 DRAGON ✓
```

### 步骤 2: Tonkeeper 验证

```
1. 打开 Tonkeeper 钱包

2. 刷新余额
   - 下拉刷新
   - 或等待自动更新

3. 查看代币
   应该显示：
   - TON Dragon
   - DRAGON
   - 余额: 1,400,000,000
   - Logo 图标

4. 点击代币
   查看详情：
   - 合约地址
   - 总供应量
   - 你的余额

5. 测试转账（可选）
   - 转 1 DRAGON 给自己
   - 验证转账功能正常
```

### 步骤 3: DeDust 验证

```
1. 访问 DeDust
   URL: https://dedust.io/

2. 搜索代币
   - 点击代币选择器
   - 输入合约地址
   - 或搜索 "DRAGON"

3. 验证显示
   应该显示：
   - TON Dragon
   - DRAGON
   - Logo
   - ⚠️ Unverified Token（正常）

4. 查看信息
   - 点击代币信息
   - 检查合约地址
   - 确认是你的代币
```

---

## 🔒 安全检查

### 合约安全验证

```
1. 合约类型确认
   □ 是标准 Jetton 合约 ✓
   □ 符合 TEP-74 标准 ✓
   □ 使用官方 TON Minter ✓

2. 权限检查
   □ 没有 Mint 权限（无法增发）✓
   □ 没有 Burn 权限（无法销毁）✓
   □ 总量固定 ✓

3. 所有权验证
   □ 你的钱包拥有全部代币 ✓
   □ 没有其他持有者 ✓
   □ 余额正确 ✓

4. 功能测试
   □ 转账功能正常 ✓
   □ 余额显示正确 ✓
   □ 交易记录可查 ✓
```

### 钱包安全

```
1. 助记词安全
   □ 已备份助记词 ✓
   □ 保存在安全地方 ✓
   □ 从未分享给任何人 ✓

2. 钱包安全
   □ 使用官方 Tonkeeper ✓
   □ 启用密码/生物识别 ✓
   □ 定期检查余额 ✓

3. 合约地址安全
   □ 已多处备份 ✓
   □ 验证地址正确 ✓
   □ 记录在安全地方 ✓
```

---

## ⚙️ 部署后配置

### 立即执行

```
1. 更新文档
   □ 在所有文档中填写合约地址
   □ 更新 README.md
   □ 更新白皮书
   □ 更新部署指南

2. 更新社交媒体
   □ Twitter 简介添加合约地址
   □ Telegram 群组描述
   □ 固定消息包含合约地址

3. 创建验证链接
   TON Scan:
   https://tonscan.org/jetton/[你的地址]
   
   保存并分享此链接
```

### 准备流动性

```
下一步：添加流动性

在部署后 1-24 小时内：
1. 准备 TON（200-500 TON）
2. 决定配对数量
3. 访问 DeDust
4. 添加 DRAGON/TON 流动性

详见：DRAGON_DEPLOYMENT_GUIDE.md
```

---

## 🛠️ 故障排除

### 常见问题

#### 问题 1: 钱包连接失败

```
症状：
- 点击 Connect 没反应
- Tonkeeper 不弹出
- 显示连接错误

解决方案：
1. 检查 Tonkeeper 是否已安装
2. 刷新页面重试
3. 清除浏览器缓存
4. 尝试其他浏览器
5. 检查网络连接
6. 更新 Tonkeeper 到最新版本
```

#### 问题 2: 部署交易失败

```
症状：
- 显示 "Transaction Failed"
- Gas 费用不足
- 交易被拒绝

解决方案：
1. 检查钱包余额
   - 至少需要 1 TON
   - 推荐 2-3 TON

2. 检查网络状态
   - TON 网络是否正常
   - 访问 tonscan.org 查看

3. 重试部署
   - 等待几分钟
   - 刷新页面
   - 重新连接钱包
   - 再次尝试

4. 检查信息
   - 确保所有字段正确
   - Logo URL 可访问
   - 数量格式正确
```

#### 问题 3: 代币未显示在钱包

```
症状：
- Tonkeeper 中看不到代币
- 余额为 0
- 没有 DRAGON 显示

解决方案：
1. 等待同步
   - 通常需要 1-5 分钟
   - 耐心等待

2. 手动刷新
   - 下拉刷新 Tonkeeper
   - 或重启应用

3. 手动添加代币
   - 点击 "+" 添加代币
   - 输入合约地址
   - 确认添加

4. 检查网络
   - 确保在主网
   - 不是测试网

5. 验证部署
   - 在 TON Scan 查看
   - 确认部署成功
```

#### 问题 4: Logo 不显示

```
症状：
- 代币显示但没有 Logo
- Logo 显示为默认图标
- 图片加载失败

解决方案：
1. 检查 URL
   - 确保 URL 正确
   - 在浏览器中打开测试
   - 确保是 HTTPS

2. 检查图片
   - 格式正确（PNG/JPG/SVG）
   - 大小合适（推荐 256x256）
   - 文件大小不要太大（< 1MB）

3. 等待缓存
   - Logo 可能需要时间加载
   - 等待 10-30 分钟
   - 清除缓存重试

4. 重新上传
   - 如果 URL 有问题
   - 重新上传图片
   - 获取新 URL
   - 注意：合约部署后无法修改 Logo URL
```

---

## 📊 部署成本分析

### Gas 费用明细

```
部署交易：
- 合约部署: ~0.3-0.4 TON
- 初始化: ~0.1 TON
- 网络费用: ~0.05 TON
---
总计: ~0.5 TON

实际费用可能因网络拥堵而变化
建议准备: 1-2 TON
```

### 总成本估算

```
最低成本：
- 部署: 0.5 TON
- 测试交易: 0.1 TON
- 余量: 0.4 TON
---
总计: 1 TON (~$4)

推荐预算：
- 部署: 0.5 TON
- 初始流动性: 200 TON
- 营销: 50 TON
- 应急: 20 TON
---
总计: 270.5 TON (~$1,082)
```

---

## ✅ 部署检查清单

### 部署前

```
□ Tonkeeper 已安装并备份
□ 钱包有足够 TON（≥ 1 TON）
□ 钱包在主网模式
□ Logo 已上传并获得 URL
□ Logo URL 可访问
□ 代币信息已确认
□ 描述文案已准备
□ 已阅读本指南
```

### 部署中

```
□ 访问官方 TON Minter
□ 钱包成功连接
□ 所有信息填写正确
□ 数量检查无误（9个零）
□ Logo URL 正确
□ 最后检查完成
□ 确认交易
□ 等待完成
```

### 部署后

```
□ 合约地址已保存（多处备份）
□ 交易哈希已记录
□ TON Scan 验证通过
□ Tonkeeper 显示代币
□ Logo 正确显示
□ 余额正确（14亿）
□ 文档已更新
□ 社交媒体已更新
□ 准备添加流动性
```

---

## 🎯 下一步

部署成功后：

```
1. 立即：
   □ 保存所有信息
   □ 验证合约
   □ 更新文档

2. 1小时内：
   □ 更新社交媒体
   □ 准备流动性

3. 24小时内：
   □ 添加流动性
   □ 发布公告
   □ 开始营销

4. 1周内：
   □ 申请 CMC/CG
   □ 社区建设
   □ 持续运营
```

---

**🐉 准备好部署东方巨龙了吗？**

**按照这个计划，稳步执行，成功部署！** 🚀

---

*最后更新: 2025年10月24日*

