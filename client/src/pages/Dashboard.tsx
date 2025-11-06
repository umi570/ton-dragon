import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Coins, Gift, TrendingUp, Users, Calendar, Trophy, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth();
  const { data: profile, isLoading: profileLoading } = trpc.user.getProfile.useQuery(undefined, {
    enabled: !!user,
  });
  const { data: checkinStatus } = trpc.checkin.checkTodayStatus.useQuery(undefined, {
    enabled: !!user,
  });
  const { data: leaderboard } = trpc.points.getLeaderboard.useQuery({ limit: 10 });
  
  const checkinMutation = trpc.checkin.dailyCheckin.useMutation({
    onSuccess: (data) => {
      toast.success(`签到成功！获得 ${data.pointsEarned} 积分`, {
        description: `连续签到 ${data.consecutiveDays} 天`,
      });
    },
    onError: (error) => {
      toast.error("签到失败", {
        description: error.message,
      });
    },
  });

  if (authLoading || profileLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-950 via-amber-950 to-slate-950 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-amber-400" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-950 via-amber-950 to-slate-950 flex items-center justify-center">
        <Card className="bg-slate-900/50 border-amber-600/30 max-w-md">
          <CardHeader>
            <CardTitle className="text-amber-400">请先登录</CardTitle>
            <CardDescription className="text-amber-200/60">
              登录后即可使用所有功能
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full bg-amber-600 hover:bg-amber-700">
              登录
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleCheckin = () => {
    checkinMutation.mutate();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-950 via-amber-950 to-slate-950">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-amber-400 mb-2">
            欢迎回来，{profile?.user?.name || "龙的传人"}！
          </h1>
          <p className="text-amber-200/60">
            继续你的龙之旅程
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-slate-900/50 border-amber-600/30">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-amber-100">
                积分余额
              </CardTitle>
              <Coins className="h-4 w-4 text-amber-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-400">
                {profile?.points?.balance || 0}
              </div>
              <p className="text-xs text-amber-200/60 mt-1">
                累计获得 {profile?.points?.totalEarned || 0}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-amber-600/30">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-amber-100">
                签到天数
              </CardTitle>
              <Calendar className="h-4 w-4 text-amber-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-400">
                {profile?.checkinStats?.totalDays || 0}
              </div>
              <p className="text-xs text-amber-200/60 mt-1">
                连续 {profile?.checkinStats?.currentStreak || 0} 天
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-amber-600/30">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-amber-100">
                推荐人数
              </CardTitle>
              <Users className="h-4 w-4 text-amber-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-400">
                {profile?.referralCount || 0}
              </div>
              <p className="text-xs text-amber-200/60 mt-1">
                邀请更多朋友
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-amber-600/30">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-amber-100">
                钱包地址
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-amber-400" />
            </CardHeader>
            <CardContent>
              <div className="text-sm font-mono text-amber-400 truncate">
                {profile?.user?.tonWalletAddress ? 
                  `${profile.user.tonWalletAddress.slice(0, 6)}...${profile.user.tonWalletAddress.slice(-4)}` : 
                  "未连接"}
              </div>
              <p className="text-xs text-amber-200/60 mt-1">
                {profile?.user?.tonWalletAddress ? "已连接" : "请连接钱包"}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Daily Checkin */}
          <Card className="bg-slate-900/50 border-amber-600/30">
            <CardHeader>
              <CardTitle className="text-amber-100 flex items-center gap-2">
                <Gift className="h-5 w-5 text-amber-400" />
                每日签到
              </CardTitle>
              <CardDescription className="text-amber-200/60">
                每天签到获得积分奖励
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-amber-100">今日状态</span>
                  <span className={`font-bold ${checkinStatus?.hasCheckedIn ? "text-green-400" : "text-amber-400"}`}>
                    {checkinStatus?.hasCheckedIn ? "已签到" : "未签到"}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-amber-100">连续签到</span>
                  <span className="font-bold text-amber-400">
                    {profile?.checkinStats?.currentStreak || 0} 天
                  </span>
                </div>
                <Button
                  className="w-full bg-amber-600 hover:bg-amber-700"
                  disabled={checkinStatus?.hasCheckedIn || checkinMutation.isPending}
                  onClick={handleCheckin}
                >
                  {checkinMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      签到中...
                    </>
                  ) : checkinStatus?.hasCheckedIn ? (
                    "今日已签到"
                  ) : (
                    "立即签到"
                  )}
                </Button>
                <div className="text-xs text-amber-200/60 space-y-1">
                  <p>• 每日签到：10 积分</p>
                  <p>• 连续 7 天：额外 100 积分</p>
                  <p>• 连续 30 天：额外 500 积分</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Leaderboard */}
          <Card className="bg-slate-900/50 border-amber-600/30">
            <CardHeader>
              <CardTitle className="text-amber-100 flex items-center gap-2">
                <Trophy className="h-5 w-5 text-amber-400" />
                积分排行榜
              </CardTitle>
              <CardDescription className="text-amber-200/60">
                前 10 名龙的传人
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {leaderboard?.slice(0, 10).map((item, index) => (
                  <div
                    key={item.userId}
                    className="flex items-center justify-between p-2 rounded bg-slate-800/50"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`font-bold ${
                        index === 0 ? "text-yellow-400" :
                        index === 1 ? "text-gray-300" :
                        index === 2 ? "text-orange-400" :
                        "text-amber-200/60"
                      }`}>
                        #{index + 1}
                      </span>
                      <span className="text-amber-100">
                        {item.userName || item.telegramUsername || `用户 ${item.userId}`}
                      </span>
                    </div>
                    <span className="font-bold text-amber-400">
                      {item.balance}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
