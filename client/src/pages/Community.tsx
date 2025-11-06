import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_LOGO, APP_TITLE } from "@/const";
import { ArrowLeft, MessageCircle, Twitter, Github, Send, Users, Globe } from "lucide-react";
import { Link } from "wouter";

export default function Community() {
  const socialLinks = [
    {
      name: "Telegram 社区",
      description: "加入我们的主要社区，与龙的传人交流",
      icon: Send,
      url: "https://t.me/TONDragon",
      members: "10,000+",
      color: "from-blue-600 to-blue-400",
    },
    {
      name: "Telegram 中文群",
      description: "中文社区，龙的传人聚集地",
      icon: MessageCircle,
      url: "https://t.me/TONDragonCN",
      members: "5,000+",
      color: "from-green-600 to-green-400",
    },
    {
      name: "Twitter / X",
      description: "关注最新动态和公告",
      icon: Twitter,
      url: "https://twitter.com/TONDragon",
      members: "3,000+",
      color: "from-sky-600 to-sky-400",
    },
    {
      name: "GitHub",
      description: "开源代码，欢迎贡献",
      icon: Github,
      url: "https://github.com/umi570/ton-dragon",
      members: "100+",
      color: "from-gray-700 to-gray-600",
    },
  ];

  const communityRoles = [
    {
      title: "🐉 龙王",
      description: "社区领袖和核心贡献者",
      requirements: ["持有 10M+ DRAGON", "活跃贡献 6 个月+", "社区认可"],
      benefits: ["治理投票权重 x5", "独家 NFT", "团队直接沟通"],
    },
    {
      title: "🔥 龙骑士",
      description: "活跃的社区成员",
      requirements: ["持有 1M+ DRAGON", "活跃贡献 3 个月+", "完成任务"],
      benefits: ["治理投票权重 x2", "专属徽章", "优先参与活动"],
    },
    {
      title: "⚡ 龙卫士",
      description: "忠实的持有者",
      requirements: ["持有 100K+ DRAGON", "持有 1 个月+"],
      benefits: ["基础投票权", "社区访问", "奖励资格"],
    },
  ];

  const communityActivities = [
    {
      title: "每周 AMA",
      time: "每周五 20:00 UTC+8",
      description: "团队与社区问答互动",
      icon: "💬",
    },
    {
      title: "月度竞赛",
      time: "每月举办",
      description: "创意比赛，赢取 DRAGON 奖励",
      icon: "🏆",
    },
    {
      title: "社区提案",
      time: "随时提交",
      description: "参与项目治理和决策",
      icon: "📋",
    },
    {
      title: "线上聚会",
      time: "不定期",
      description: "社区成员线上交流活动",
      icon: "🎉",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-950 via-amber-950 to-slate-950">
      {/* Header */}
      <header className="container mx-auto px-4 py-8">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={APP_LOGO || "/dragon-logo.png"} alt="TON Dragon" className="h-12 w-12" />
            <span className="text-2xl font-bold text-amber-400">{APP_TITLE}</span>
          </div>
          <Link href="/">
            <Button variant="ghost" className="text-amber-100 hover:text-amber-400">
              <ArrowLeft className="mr-2 h-4 w-4" />
              返回首页
            </Button>
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-5xl font-bold text-amber-400 mb-4">
          🐉 加入龙的家族
        </h1>
        <p className="text-xl text-amber-200/80 max-w-2xl mx-auto mb-8">
          14 亿龙的传人，团结在一起，共创财富！
        </p>
        <div className="flex items-center justify-center gap-8 text-amber-100">
          <div>
            <Users className="h-8 w-8 mx-auto mb-2 text-amber-400" />
            <p className="text-2xl font-bold">10,000+</p>
            <p className="text-sm text-amber-200/60">社区成员</p>
          </div>
          <div>
            <Globe className="h-8 w-8 mx-auto mb-2 text-amber-400" />
            <p className="text-2xl font-bold">50+</p>
            <p className="text-sm text-amber-200/60">国家和地区</p>
          </div>
          <div>
            <MessageCircle className="h-8 w-8 mx-auto mb-2 text-amber-400" />
            <p className="text-2xl font-bold">24/7</p>
            <p className="text-sm text-amber-200/60">活跃交流</p>
          </div>
        </div>
      </section>

      {/* Social Links */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-amber-400 text-center mb-8">
          社交媒体
        </h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {socialLinks.map((link) => (
            <Card key={link.name} className="bg-slate-900/50 border-amber-600/30 hover:border-amber-600 transition-all">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${link.color}`}>
                    <link.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-amber-100">{link.name}</CardTitle>
                    <CardDescription className="text-amber-200/60">
                      {link.members} 成员
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-amber-100/80 mb-4">{link.description}</p>
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  <Button className="w-full bg-amber-600 hover:bg-amber-700">
                    立即加入
                  </Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Community Roles */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-amber-400 text-center mb-8">
          社区角色
        </h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {communityRoles.map((role) => (
            <Card key={role.title} className="bg-slate-900/50 border-amber-600/30">
              <CardHeader>
                <CardTitle className="text-2xl text-amber-100 text-center">
                  {role.title}
                </CardTitle>
                <CardDescription className="text-amber-200/60 text-center">
                  {role.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <h4 className="text-amber-400 font-bold mb-2">要求：</h4>
                  <ul className="space-y-1">
                    {role.requirements.map((req, idx) => (
                      <li key={idx} className="text-amber-100/80 text-sm flex items-start gap-2">
                        <span className="text-amber-400">•</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-amber-400 font-bold mb-2">权益：</h4>
                  <ul className="space-y-1">
                    {role.benefits.map((benefit, idx) => (
                      <li key={idx} className="text-amber-100/80 text-sm flex items-start gap-2">
                        <span className="text-green-400">✓</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Community Activities */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-amber-400 text-center mb-8">
          社区活动
        </h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {communityActivities.map((activity) => (
            <Card key={activity.title} className="bg-slate-900/50 border-amber-600/30">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{activity.icon}</span>
                  <div>
                    <CardTitle className="text-amber-100">{activity.title}</CardTitle>
                    <CardDescription className="text-amber-200/60">
                      {activity.time}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-amber-100/80">{activity.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Community Guidelines */}
      <section className="container mx-auto px-4 py-12">
        <Card className="bg-slate-900/50 border-amber-600/30 max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="text-3xl text-amber-400 text-center">
              📜 社区准则
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 text-amber-100/80">
              <div>
                <h4 className="text-amber-400 font-bold mb-2">✅ 我们鼓励：</h4>
                <ul className="space-y-1 ml-4">
                  <li>• 友善和尊重的交流</li>
                  <li>• 建设性的讨论和建议</li>
                  <li>• 帮助新成员融入社区</li>
                  <li>• 分享有价值的内容和见解</li>
                </ul>
              </div>
              <div>
                <h4 className="text-red-400 font-bold mb-2">❌ 我们禁止：</h4>
                <ul className="space-y-1 ml-4">
                  <li>• 发布垃圾信息和广告</li>
                  <li>• 人身攻击和骚扰</li>
                  <li>• 传播虚假信息</li>
                  <li>• 操纵市场和欺诈行为</li>
                </ul>
              </div>
              <p className="text-sm text-amber-200/60 italic mt-4">
                违反社区准则可能导致警告、禁言或永久封禁。让我们共同维护一个健康、积极的社区环境！
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-12 text-center">
        <h3 className="text-3xl font-bold text-amber-400 mb-4">
          准备好加入了吗？
        </h3>
        <p className="text-xl text-amber-200/80 mb-8">
          龙的传人，我们在 Telegram 等你！
        </p>
        <a href="https://t.me/TONDragon" target="_blank" rel="noopener noreferrer">
          <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white text-lg px-8">
            <Send className="mr-2 h-5 w-5" />
            加入 Telegram
          </Button>
        </a>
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
