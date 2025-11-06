import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_LOGO, APP_TITLE } from "@/const";
import { ArrowLeft, CheckCircle2, Circle, Clock } from "lucide-react";
import { Link } from "wouter";

export default function Roadmap() {
  const phases = [
    {
      id: 1,
      title: "第一阶段：龙的觉醒",
      subtitle: "The Awakening",
      duration: "第 1 个月",
      status: "active",
      goal: "聚集龙的传人",
      milestones: [
        "1,000+ 持有者",
        "$100K+ 市值",
        "建立核心社区",
        "启动 Telegram Bot",
      ],
      tasks: [
        { name: "代币部署", completed: false },
        { name: "添加流动性", completed: false },
        { name: "社交媒体建设", completed: false },
        { name: "社区招募", completed: false },
        { name: "Telegram Bot 上线", completed: false },
      ],
    },
    {
      id: 2,
      title: "第二阶段：龙的成长",
      subtitle: "The Growth",
      duration: "第 2-3 个月",
      status: "upcoming",
      goal: "力量增强",
      milestones: [
        "10,000+ 持有者",
        "$1M+ 市值",
        "CMC/CG 上架",
        "合作伙伴拓展",
      ],
      tasks: [
        { name: "申请 CoinMarketCap", completed: false },
        { name: "申请 CoinGecko", completed: false },
        { name: "启动营销活动", completed: false },
        { name: "推出奖励系统", completed: false },
        { name: "建立 DAO 治理", completed: false },
      ],
    },
    {
      id: 3,
      title: "第三阶段：龙的腾飞",
      subtitle: "The Rise",
      duration: "第 4-6 个月",
      status: "upcoming",
      goal: "展翅高飞",
      milestones: [
        "50,000+ 持有者",
        "$10M+ 市值",
        "CEX 上架",
        "Mini App 游戏上线",
      ],
      tasks: [
        { name: "申请中心化交易所", completed: false },
        { name: "推出 Telegram Mini App", completed: false },
        { name: "龙的养成游戏", completed: false },
        { name: "NFT 系统", completed: false },
        { name: "国际化扩展", completed: false },
      ],
    },
    {
      id: 4,
      title: "第四阶段：龙的崛起",
      subtitle: "The Dominance",
      duration: "第 7-12 个月",
      status: "upcoming",
      goal: "改变世界",
      milestones: [
        "100,000+ 持有者",
        "$50M+ 市值",
        "全球影响力",
        "生态系统完善",
      ],
      tasks: [
        { name: "多链部署", completed: false },
        { name: "DeFi 集成", completed: false },
        { name: "元宇宙布局", completed: false },
        { name: "战略合作", completed: false },
        { name: "慈善基金", completed: false },
      ],
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-6 w-6 text-green-400" />;
      case "active":
        return <Clock className="h-6 w-6 text-amber-400 animate-pulse" />;
      default:
        return <Circle className="h-6 w-6 text-amber-200/40" />;
    }
  };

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
          🗺️ 龙的征程
        </h1>
        <p className="text-xl text-amber-200/80 max-w-2xl mx-auto">
          从觉醒到崛起，见证东方巨龙的腾飞之路
        </p>
      </section>

      {/* Roadmap */}
      <section className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto space-y-8">
          {phases.map((phase, index) => (
            <div key={phase.id} className="relative">
              {/* Connector Line */}
              {index < phases.length - 1 && (
                <div className="absolute left-6 top-24 bottom-0 w-0.5 bg-amber-600/30 -mb-8" />
              )}

              <Card className={`bg-slate-900/50 border-2 ${
                phase.status === "active" 
                  ? "border-amber-600 shadow-lg shadow-amber-600/20" 
                  : "border-amber-600/30"
              }`}>
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="mt-1">
                      {getStatusIcon(phase.status)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <CardTitle className="text-2xl text-amber-100">
                          {phase.title}
                        </CardTitle>
                        <span className="text-sm text-amber-400 bg-amber-950/50 px-3 py-1 rounded-full">
                          {phase.duration}
                        </span>
                      </div>
                      <CardDescription className="text-lg text-amber-200/60 mb-2">
                        {phase.subtitle}
                      </CardDescription>
                      <p className="text-amber-100 font-medium">
                        目标：{phase.goal}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Milestones */}
                    <div>
                      <h4 className="text-amber-400 font-bold mb-3 flex items-center gap-2">
                        🎯 里程碑
                      </h4>
                      <ul className="space-y-2">
                        {phase.milestones.map((milestone, idx) => (
                          <li key={idx} className="text-amber-100/80 flex items-start gap-2">
                            <span className="text-amber-400 mt-1">•</span>
                            <span>{milestone}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tasks */}
                    <div>
                      <h4 className="text-amber-400 font-bold mb-3 flex items-center gap-2">
                        ✅ 任务清单
                      </h4>
                      <ul className="space-y-2">
                        {phase.tasks.map((task, idx) => (
                          <li key={idx} className="text-amber-100/80 flex items-start gap-2">
                            {task.completed ? (
                              <CheckCircle2 className="h-5 w-5 text-green-400 mt-0.5" />
                            ) : (
                              <Circle className="h-5 w-5 text-amber-200/40 mt-0.5" />
                            )}
                            <span className={task.completed ? "line-through text-amber-200/40" : ""}>
                              {task.name}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </section>

      {/* Vision */}
      <section className="container mx-auto px-4 py-16">
        <Card className="bg-slate-900/50 border-amber-600/30 max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="text-3xl text-amber-400 text-center">
              🌟 我们的愿景
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-xl text-amber-100">
              当 TON Dragon 成功时，我们将证明：
            </p>
            <div className="grid md:grid-cols-2 gap-4 mt-6">
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <p className="text-amber-400 font-bold mb-2">✓ 龙的传人的力量</p>
                <p className="text-amber-100/60 text-sm">14 亿人团结一心</p>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <p className="text-amber-400 font-bold mb-2">✓ 团结的价值</p>
                <p className="text-amber-100/60 text-sm">互助共赢，共同繁荣</p>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <p className="text-amber-400 font-bold mb-2">✓ 文化的自信</p>
                <p className="text-amber-100/60 text-sm">东方文化的力量</p>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-lg">
                <p className="text-amber-400 font-bold mb-2">✓ 东方的崛起</p>
                <p className="text-amber-100/60 text-sm">改变世界的未来</p>
              </div>
            </div>
            <p className="text-lg text-amber-200 mt-6 italic">
              "我是龙的传人，我们团结在一起，就是不可战胜的东方巨龙！"
            </p>
          </CardContent>
        </Card>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-12 text-center">
        <Link href="/dashboard">
          <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white text-lg px-8">
            加入我们的征程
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
