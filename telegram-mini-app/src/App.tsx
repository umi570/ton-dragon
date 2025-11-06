import { useEffect, useState } from 'react';
import WebApp from '@twa-dev/sdk';

function App() {
  const [user, setUser] = useState<any>(null);
  const [dragonLevel, setDragonLevel] = useState(1);
  const [dragonExp, setDragonExp] = useState(0);
  const [coins, setCoins] = useState(0);

  useEffect(() => {
    // 初始化 Telegram Web App
    WebApp.ready();
    WebApp.expand();
    
    // 设置主题颜色
    WebApp.setHeaderColor('#92400e');
    WebApp.setBackgroundColor('#78350f');
    
    // 获取用户信息
    if (WebApp.initDataUnsafe.user) {
      setUser(WebApp.initDataUnsafe.user);
    }
    
    // 加载用户数据
    loadUserData();
  }, []);

  const loadUserData = async () => {
    // TODO: 从后端 API 加载用户数据
    // const response = await fetch(`/api/dragon/get?userId=${user.id}`);
    // const data = await response.json();
    // setDragonLevel(data.level);
    // setDragonExp(data.exp);
    // setCoins(data.coins);
  };

  const handleFeedDragon = () => {
    if (coins >= 100) {
      setCoins(coins - 100);
      setDragonExp(dragonExp + 50);
      
      // 检查是否升级
      if (dragonExp + 50 >= dragonLevel * 100) {
        setDragonLevel(dragonLevel + 1);
        setDragonExp(0);
        WebApp.showAlert(`恭喜！你的龙升级到 ${dragonLevel + 1} 级了！`);
      }
      
      WebApp.HapticFeedback.impactOccurred('medium');
    } else {
      WebApp.showAlert('金币不足！需要 100 金币');
    }
  };

  const handleMine = () => {
    setCoins(coins + 10);
    WebApp.HapticFeedback.impactOccurred('light');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-950 to-slate-950 text-white p-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-amber-400 mb-2">
          🐉 TON Dragon
        </h1>
        {user && (
          <p className="text-amber-200/80">
            欢迎，{user.first_name}！
          </p>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-slate-900/50 rounded-lg p-3 border border-amber-600/30">
          <div className="text-xs text-amber-200/60 mb-1">等级</div>
          <div className="text-2xl font-bold text-amber-400">{dragonLevel}</div>
        </div>
        <div className="bg-slate-900/50 rounded-lg p-3 border border-amber-600/30">
          <div className="text-xs text-amber-200/60 mb-1">经验</div>
          <div className="text-2xl font-bold text-amber-400">{dragonExp}</div>
        </div>
        <div className="bg-slate-900/50 rounded-lg p-3 border border-amber-600/30">
          <div className="text-xs text-amber-200/60 mb-1">金币</div>
          <div className="text-2xl font-bold text-amber-400">{coins}</div>
        </div>
      </div>

      {/* Dragon Display */}
      <div className="bg-slate-900/50 rounded-lg p-6 border border-amber-600/30 mb-6 text-center">
        <div className="text-8xl mb-4">🐉</div>
        <div className="text-xl font-bold text-amber-400 mb-2">
          龙 Lv.{dragonLevel}
        </div>
        <div className="w-full bg-slate-800 rounded-full h-3 mb-2">
          <div
            className="bg-amber-600 h-3 rounded-full transition-all"
            style={{ width: `${(dragonExp / (dragonLevel * 100)) * 100}%` }}
          />
        </div>
        <div className="text-sm text-amber-200/60">
          {dragonExp} / {dragonLevel * 100} EXP
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <button
          onClick={handleFeedDragon}
          className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 px-6 rounded-lg transition-colors"
        >
          🍖 喂食龙 (-100 金币)
        </button>
        
        <button
          onClick={handleMine}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-6 rounded-lg transition-colors"
        >
          ⛏️ 挖矿 (+10 金币)
        </button>
        
        <button
          onClick={() => WebApp.openTelegramLink('https://t.me/TONDragon')}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-lg transition-colors"
        >
          💬 加入社区
        </button>
      </div>

      {/* Info */}
      <div className="mt-6 text-center text-sm text-amber-200/60">
        <p>龙的传人，共创财富！</p>
        <p className="mt-2">Descendants of the Dragon, United in Wealth!</p>
      </div>
    </div>
  );
}

export default App;
