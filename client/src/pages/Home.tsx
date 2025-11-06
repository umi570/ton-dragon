import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_LOGO, APP_TITLE } from "@/const";
import { ArrowRight, Coins, Shield, Users, Zap, TrendingUp, Trophy } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-950 via-amber-950 to-slate-950">
      {/* Hero Section */}
      <header className="container mx-auto px-4 py-8">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={APP_LOGO || "/dragon-logo.png"} alt="TON Dragon" className="h-12 w-12" />
            <span className="text-2xl font-bold text-amber-400">{APP_TITLE}</span>
          </div>
          <div className="flex gap-4">
            <Link href="/whitepaper">
              <Button variant="ghost" className="text-amber-100 hover:text-amber-400">
                白皮书
              </Button>
            </Link>
            <Link href="/roadmap">
              <Button variant="ghost" className="text-amber-100 hover:text-amber-400">
                路线图
              </Button>
            </Link>
            <Link href="/community">
              <Button variant="ghost" className="text-amber-100 hover:text-amber-400">
                社区
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button className="bg-amber-600 hover:bg-amber-700 text-white">
                启动应用
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Content */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl font-bold text-amber-400 mb-6 drop-shadow-lg">
            🐉 TON Dragon
          </h1>
          <h2 className="text-4xl font-bold text-amber-100 mb-4">
            龙的传人，共创财富
          </h2>
          <p className="text-2xl text-amber-200 mb-8">
            Descendants of the Dragon, United in Wealth
          </p>
          <p className="text-xl text-amber-100/80 mb-12 max-w-2xl mx-auto">
            14 亿代币，代表 14 亿龙的传人。东方巨龙在 TON 区块链上觉醒，团结创造财富，共同繁荣！
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/dashboard">
              <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white text-lg px-8">
                立即加入
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <a href="https://t.me/TONDragon" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="border-amber-400 text-amber-400 hover:bg-amber-400/10 text-lg px-8">
                加入 Telegram
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Token Info */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-amber-400 text-center mb-12">
            代币信息
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="bg-slate-900/50 border-amber-600/30">
              <CardHeader>
                <CardTitle className="text-amber-400 flex items-center gap-2">
                  <Coins className="h-5 w-5" />
                  总供应量
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-amber-100">1,400,000,000</p>
                <p className="text-amber-200/60 text-sm mt-2">14 亿 DRAGON</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-amber-600/30">
              <CardHeader>
                <CardTitle className="text-amber-400 flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  社区空投
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-amber-100">50%</p>
                <p className="text-amber-200/60 text-sm mt-2">700M 代币</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-amber-600/30">
              <CardHeader>
                <CardTitle className="text-amber-400 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  流动性池
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-amber-100">25%</p>
                <p className="text-amber-200/60 text-sm mt-2">350M 代币</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-amber-600/30">
              <CardHeader>
                <CardTitle className="text-amber-400 flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  反巨鲸
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-amber-100">0.5%</p>
                <p className="text-amber-200/60 text-sm mt-2">单地址上限</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-amber-400 text-center mb-12">
            核心特色
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-slate-900/50 border-amber-600/30">
              <CardHeader>
                <Zap className="h-12 w-12 text-amber-400 mb-4" />
                <CardTitle className="text-amber-100">龙的力量</CardTitle>
                <CardDescription className="text-amber-200/60">
                  Dragon's Power
                </CardDescription>
              </CardHeader>
              <CardContent className="text-amber-100/80">
                <ul className="space-y-2">
                  <li>• 对抗中心化金融</li>
                  <li>• 保护散户利益</li>
                  <li>• 反对巨鲸操控</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-amber-600/30">
              <CardHeader>
                <Trophy className="h-12 w-12 text-amber-400 mb-4" />
                <CardTitle className="text-amber-100">龙的智慧</CardTitle>
                <CardDescription className="text-amber-200/60">
                  Dragon's Wisdom
                </CardDescription>
              </CardHeader>
              <CardContent className="text-amber-100/80">
                <ul className="space-y-2">
                  <li>• 理性投资</li>
                  <li>• 长期主义</li>
                  <li>• 教育赋能</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-amber-600/30">
              <CardHeader>
                <Users className="h-12 w-12 text-amber-400 mb-4" />
                <CardTitle className="text-amber-100">龙的团结</CardTitle>
                <CardDescription className="text-amber-200/60">
                  Dragon's Unity
                </CardDescription>
              </CardHeader>
              <CardContent className="text-amber-100/80">
                <ul className="space-y-2">
                  <li>• 14 亿人心连心</li>
                  <li>• 互助共赢</li>
                  <li>• 社区自治</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Roadmap Preview */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-amber-400 mb-8">
            路线图
          </h3>
          <div className="space-y-6">
            <Card className="bg-slate-900/50 border-amber-600/30">
              <CardHeader>
                <CardTitle className="text-amber-100">第一阶段：龙的觉醒</CardTitle>
                <CardDescription className="text-amber-200/60">第 1 个月</CardDescription>
              </CardHeader>
              <CardContent className="text-amber-100/80">
                <p>目标：聚集龙的传人</p>
                <p className="text-sm mt-2">里程碑：1,000+ 持有者，$100K+ 市值</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-amber-600/30">
              <CardHeader>
                <CardTitle className="text-amber-100">第二阶段：龙的成长</CardTitle>
                <CardDescription className="text-amber-200/60">第 2-3 个月</CardDescription>
              </CardHeader>
              <CardContent className="text-amber-100/80">
                <p>目标：力量增强</p>
                <p className="text-sm mt-2">里程碑：10,000+ 持有者，$1M+ 市值</p>
              </CardContent>
            </Card>

            <Link href="/roadmap">
              <Button variant="outline" className="border-amber-400 text-amber-400 hover:bg-amber-400/10 mt-4">
                查看完整路线图
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl font-bold text-amber-400 mb-6">
            准备好加入龙的家族了吗？
          </h3>
          <p className="text-xl text-amber-100/80 mb-8">
            14 亿龙的传人，当我们团结在一起，没有什么能阻挡我们！
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/dashboard">
              <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white text-lg px-8">
                立即开始
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <a href="https://twitter.com/TONDragon" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="border-amber-400 text-amber-400 hover:bg-amber-400/10 text-lg px-8">
                关注 Twitter
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-amber-600/30 bg-slate-950/80">
        <div className="container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-amber-400 font-bold mb-4">TON Dragon</h4>
              <p className="text-amber-100/60 text-sm">
                龙的传人，共创财富
              </p>
            </div>
            <div>
              <h4 className="text-amber-400 font-bold mb-4">资源</h4>
              <ul className="space-y-2 text-amber-100/60 text-sm">
                <li><Link href="/whitepaper">白皮书</Link></li>
                <li><Link href="/roadmap">路线图</Link></li>
                <li><a href="/docs">文档</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-amber-400 font-bold mb-4">社区</h4>
              <ul className="space-y-2 text-amber-100/60 text-sm">
                <li><a href="https://t.me/TONDragon" target="_blank" rel="noopener noreferrer">Telegram</a></li>
                <li><a href="https://twitter.com/TONDragon" target="_blank" rel="noopener noreferrer">Twitter</a></li>
                <li><a href="https://github.com/umi570/ton-dragon" target="_blank" rel="noopener noreferrer">GitHub</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-amber-400 font-bold mb-4">法律</h4>
              <ul className="space-y-2 text-amber-100/60 text-sm">
                <li><a href="#">风险提示</a></li>
                <li><a href="#">免责声明</a></li>
                <li><a href="#">隐私政策</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-amber-600/30 mt-8 pt-8 text-center text-amber-100/60 text-sm">
            <p>© 2025 TON Dragon. All rights reserved.</p>
            <p className="mt-2">⚠️ 加密货币投资有极高风险，请只投资你能承受损失的金额</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
