import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_LOGO, APP_TITLE } from "@/const";
import { ArrowLeft, Download } from "lucide-react";
import { Link } from "wouter";
import { Streamdown } from "streamdown";

export default function Whitepaper() {
  const whitepaper = `
# TON Dragon 白皮书

## 东方巨龙，腾飞崛起

---

## 执行摘要

**TON Dragon** 是一个基于 TON 区块链的社区驱动型代币项目，象征着 14 亿龙的传人的团结与力量。我们不仅是一个代币，更是一场文化运动，旨在通过区块链技术实现共同繁荣。

### 核心价值主张

- **文化符号**：龙是中华民族的图腾，代表力量、智慧和团结
- **象征意义**：14 亿代币代表 14 亿龙的传人
- **社区驱动**：真正的去中心化治理和公平分配
- **长期价值**：反巨鲸机制和钻石手奖励

---

## 愿景与使命

### 愿景

成为全球最具文化影响力的社区代币，让东方巨龙在区块链上腾飞。

### 使命

- 团结 14 亿龙的传人，共创财富
- 对抗中心化金融，保护散户利益
- 弘扬东方文化，增强文化自信
- 建立公平、透明的社区治理机制

### 核心价值观

1. **龙的力量** - 对抗不公平，保护散户
2. **龙的智慧** - 理性投资，长期主义
3. **龙的团结** - 14 亿人心连心
4. **龙的崛起** - 东方觉醒，改变世界

---

## 代币经济学

### 基本信息

\`\`\`
名称: TON Dragon
符号: DRAGON
总供应量: 1,400,000,000 (14亿)
区块链: TON (The Open Network)
代币标准: Jetton (TEP-74)
\`\`\`

### 分配方案

| 分配类别 | 比例 | 数量 | 说明 |
|---------|------|------|------|
| 社区空投和奖励 | 50% | 700M | 用于社区建设和奖励 |
| 流动性池 | 25% | 350M | 确保交易流动性 |
| 社区金库 | 15% | 210M | DAO 治理使用 |
| 团队 | 8% | 112M | 锁仓 2 年 |
| 顾问和合作伙伴 | 2% | 28M | 战略合作 |

### 特色机制

#### 1. 反巨鲸机制

- 单地址持有上限：0.5% (7M DRAGON)
- 防止大户操控市场
- 保护散户利益

#### 2. 钻石手奖励

持有时间越长，奖励越多：

- 持有 1 个月：2% 奖励
- 持有 3 个月：5% 奖励
- 持有 6 个月：10% 奖励
- 持有 12 个月：20% 奖励

#### 3. 龙议会 DAO

- 社区提案和投票
- 透明的治理机制
- 代币持有者决定项目方向

#### 4. 龙的传承

贡献积分系统，奖励社区贡献者：

- 内容创作奖励
- 社区活动奖励
- 推荐奖励
- 特殊贡献奖励

---

## 技术架构

### TON 区块链优势

1. **高性能**：每秒处理数百万笔交易
2. **低成本**：Gas 费用极低
3. **可扩展**：分片技术支持无限扩展
4. **Telegram 集成**：10 亿用户基础

### 智能合约

- 标准 Jetton 合约（TEP-74）
- 经过充分审计和测试
- 安全可靠，社区认可

### 技术栈

- **区块链**：TON
- **前端**：React + Tailwind CSS
- **后端**：Node.js + tRPC
- **数据库**：MySQL/TiDB
- **Telegram**：Bot + Mini App

---

## 产品和服务

### 1. Telegram Bot

- 每日签到系统
- 积分累积和兑换
- 推荐奖励系统
- 排行榜功能

### 2. Telegram Mini App

#### 龙的养成游戏

- 领养龙蛋
- 喂食和训练
- 战斗系统
- NFT 繁殖

#### 挖矿游戏

- 点击挖矿
- 自动挖矿
- 升级系统
- 公会系统

### 3. Web 应用

- 项目信息展示
- 钱包连接
- 积分管理
- DAO 治理

---

## 路线图

### 第一阶段：龙的觉醒（第 1 个月）

**目标**：聚集龙的传人

**里程碑**：
- 1,000+ 持有者
- $100K+ 市值
- 建立核心社区

### 第二阶段：龙的成长（第 2-3 个月）

**目标**：力量增强

**里程碑**：
- 10,000+ 持有者
- $1M+ 市值
- CMC/CG 上架

### 第三阶段：龙的腾飞（第 4-6 个月）

**目标**：展翅高飞

**里程碑**：
- 50,000+ 持有者
- $10M+ 市值
- CEX 上架

### 第四阶段：龙的崛起（第 7-12 个月）

**目标**：改变世界

**里程碑**：
- 100,000+ 持有者
- $50M+ 市值
- 全球影响

---

## 团队和顾问

### 核心团队

- **区块链开发者**：丰富的 TON 开发经验
- **社区运营**：深谙社区建设之道
- **市场营销**：成功的加密项目经验
- **设计师**：专业的品牌设计能力

### 顾问

- TON 生态专家
- 加密货币分析师
- 社区建设顾问
- 法律合规顾问

---

## 风险提示

1. **市场风险**：加密货币价格波动大
2. **技术风险**：智能合约可能存在漏洞
3. **监管风险**：各国监管政策不同
4. **竞争风险**：市场竞争激烈

**重要提醒**：
- 请只投资你能承受损失的金额
- 本项目不构成投资建议
- 请自行研究并承担风险

---

## 法律合规

- TON Dragon 是实用型代币，不是证券
- 不承诺任何投资回报
- 请遵守您所在地区的法律法规
- 我们致力于合规运营

---

## 结语

TON Dragon 不只是一个代币项目，而是一场文化运动。我们相信，当 14 亿龙的传人团结在一起，没有什么能阻挡我们！

东方巨龙已经觉醒，准备好腾飞了吗？

**龙的传人，共创财富！**

**Descendants of the Dragon, United in Wealth!**

---

*版本: 1.0 - Dragon Edition*
*最后更新: 2025年*
  `;

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-950 via-amber-950 to-slate-950">
      {/* Header */}
      <header className="container mx-auto px-4 py-8">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={APP_LOGO || "/dragon-logo.png"} alt="TON Dragon" className="h-12 w-12" />
            <span className="text-2xl font-bold text-amber-400">{APP_TITLE}</span>
          </div>
          <div className="flex gap-4">
            <Button
              variant="outline"
              className="border-amber-400 text-amber-400 hover:bg-amber-400/10"
              onClick={() => window.open('/docs/TON_DRAGON_WHITEPAPER.md', '_blank')}
            >
              <Download className="mr-2 h-4 w-4" />
              下载 PDF
            </Button>
            <Link href="/">
              <Button variant="ghost" className="text-amber-100 hover:text-amber-400">
                <ArrowLeft className="mr-2 h-4 w-4" />
                返回首页
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Content */}
      <section className="container mx-auto px-4 py-12">
        <Card className="bg-slate-900/50 border-amber-600/30 max-w-5xl mx-auto">
          <CardHeader>
            <CardTitle className="text-4xl text-amber-400 text-center mb-4">
              📜 TON Dragon 白皮书
            </CardTitle>
          </CardHeader>
          <CardContent className="prose prose-invert prose-amber max-w-none">
            <div className="text-amber-100 whitespace-pre-wrap">
              <Streamdown>{whitepaper}</Streamdown>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-12 text-center">
        <Link href="/dashboard">
          <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white text-lg px-8">
            加入龙的家族
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-amber-600/30 bg-slate-950/80 mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-amber-100/60 text-sm">
          <p>© 2025 TON Dragon. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
