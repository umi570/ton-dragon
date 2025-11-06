import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { users } from "../drizzle/schema";
import { eq } from "drizzle-orm";

export const appRouter = router({
  system: systemRouter,
  
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // 用户相关
  user: router({
    // 获取用户信息
    getProfile: protectedProcedure.query(async ({ ctx }) => {
      const user = await db.getUserById(ctx.user.id);
      const points = await db.getUserPoints(ctx.user.id);
      const checkinStats = await db.getUserCheckinStats(ctx.user.id);
      const referrals = await db.getReferralsByReferrer(ctx.user.id);
      
      return {
        user,
        points,
        checkinStats,
        referralCount: referrals.length,
      };
    }),
    
    // 更新钱包地址
    updateWallet: protectedProcedure
      .input(z.object({
        walletAddress: z.string(),
      }))
      .mutation(async ({ ctx, input }) => {
        const db_instance = await db.getDb();
        if (!db_instance) throw new Error("Database not available");
        
        await db_instance.update(users)
          .set({ tonWalletAddress: input.walletAddress })
          .where(eq(users.id, ctx.user.id));
        
        return { success: true };
      }),
  }),

  // 积分系统
  points: router({
    // 获取积分余额
    getBalance: protectedProcedure.query(async ({ ctx }) => {
      let points = await db.getUserPoints(ctx.user.id);
      
      // 如果用户没有积分记录，初始化
      if (!points) {
        await db.initUserPoints(ctx.user.id);
        points = await db.getUserPoints(ctx.user.id);
      }
      
      return points;
    }),
    
    // 获取积分交易记录
    getTransactions: protectedProcedure
      .input(z.object({
        limit: z.number().optional().default(50),
      }))
      .query(async ({ ctx, input }) => {
        return await db.getPointTransactions(ctx.user.id, input.limit);
      }),
    
    // 获取积分排行榜
    getLeaderboard: publicProcedure
      .input(z.object({
        limit: z.number().optional().default(100),
      }))
      .query(async ({ input }) => {
        return await db.getTopPointsUsers(input.limit);
      }),
  }),

  // 签到系统
  checkin: router({
    // 每日签到
    dailyCheckin: protectedProcedure.mutation(async ({ ctx }) => {
      const today = new Date().toISOString().split('T')[0];
      
      // 检查今天是否已签到
      const todayCheckin = await db.getTodayCheckin(ctx.user.id);
      if (todayCheckin) {
        throw new Error("Already checked in today");
      }
      
      // 获取上次签到记录
      const lastCheckin = await db.getLastCheckin(ctx.user.id);
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      
      // 计算连续签到天数
      let consecutiveDays = 1;
      if (lastCheckin && lastCheckin.checkinDate === yesterday) {
        consecutiveDays = lastCheckin.consecutiveDays + 1;
      }
      
      // 计算积分奖励
      let pointsEarned = 10; // 基础积分
      
      // 连续签到奖励
      if (consecutiveDays === 7) {
        pointsEarned += 100; // 连续7天额外奖励
      } else if (consecutiveDays === 30) {
        pointsEarned += 500; // 连续30天额外奖励
      }
      
      // 创建签到记录
      await db.createCheckin({
        userId: ctx.user.id,
        checkinDate: today,
        consecutiveDays,
        pointsEarned,
      });
      
      // 增加积分
      await db.addPoints(
        ctx.user.id,
        pointsEarned,
        "daily_checkin",
        `Daily check-in (Day ${consecutiveDays})`
      );
      
      return {
        success: true,
        consecutiveDays,
        pointsEarned,
      };
    }),
    
    // 获取签到统计
    getStats: protectedProcedure.query(async ({ ctx }) => {
      return await db.getUserCheckinStats(ctx.user.id);
    }),
    
    // 检查今天是否已签到
    checkTodayStatus: protectedProcedure.query(async ({ ctx }) => {
      const todayCheckin = await db.getTodayCheckin(ctx.user.id);
      return {
        hasCheckedIn: !!todayCheckin,
        checkin: todayCheckin,
      };
    }),
  }),

  // 推荐系统
  referral: router({
    // 获取推荐统计
    getStats: protectedProcedure.query(async ({ ctx }) => {
      const referrals = await db.getReferralsByReferrer(ctx.user.id);
      const completedCount = referrals.filter(r => r.refereeCompleted).length;
      const claimedCount = referrals.filter(r => r.rewardClaimed).length;
      
      return {
        totalReferrals: referrals.length,
        completedReferrals: completedCount,
        claimedRewards: claimedCount,
        pendingRewards: completedCount - claimedCount,
      };
    }),
    
    // 获取推荐列表
    getList: protectedProcedure.query(async ({ ctx }) => {
      return await db.getReferralsByReferrer(ctx.user.id);
    }),
  }),

  // 奖励系统
  rewards: router({    // 获取可领取的奖励列表
    getPending: protectedProcedure.query(async ({ ctx }) => {
      return await db.getPendingRewards(ctx.user.id);
    }),
    
    // 领取奖励
    claim: protectedProcedure
      .input(z.object({
        rewardId: z.number(),
      }))
      .mutation(async ({ ctx, input }) => {
        const reward = await db.getRewardById(input.rewardId);
        
        if (!reward) {
          throw new Error("Reward not found");
        }
        
        if (reward.userId !== ctx.user.id) {
          throw new Error("Not your reward");
        }
        
        if (reward.status === "completed") {
          throw new Error("Reward already claimed");
        }
        
        // 发放奖励（转换为积分）
        const pointsAmount = parseInt(reward.amount);
        await db.addPoints(
          ctx.user.id,
          pointsAmount,
          "admin_adjust",
          `Claimed ${reward.rewardType} reward`
        );
        
        // 标记为已领取
        await db.markRewardAsClaimed(input.rewardId);
        
        return {
          success: true,
          amount: pointsAmount,
        };
      }),
    
    // 获取奖励历史
    getHistory: protectedProcedure
      .input(z.object({
        limit: z.number().optional().default(50),
      }))
      .query(async ({ ctx, input }) => {
        return await db.getRewardHistory(ctx.user.id, input.limit);
      }),
  }),

  // 龙的养成游戏
  dragon: router({
    // 获取龙的信息
    get: protectedProcedure.query(async ({ ctx }) => {
      return await db.getDragonPet(ctx.user.id);
    }),
    
    // 创建龙
    create: protectedProcedure
      .input(z.object({
        name: z.string().min(1).max(64),
      }))
      .mutation(async ({ ctx, input }) => {
        const existing = await db.getDragonPet(ctx.user.id);
        if (existing) {
          throw new Error("Dragon already exists");
        }
        
        await db.createDragonPet({
          userId: ctx.user.id,
          name: input.name,
          level: 1,
          experience: 0,
          strength: 10,
          wisdom: 10,
          unity: 10,
        });
        
        return { success: true };
      }),
    
    // 喂食龙
    feed: protectedProcedure.mutation(async ({ ctx }) => {
      const dragon = await db.getDragonPet(ctx.user.id);
      if (!dragon) {
        throw new Error("Dragon not found");
      }
      
      // 检查积分是否足够（喂食需要 100 积分）
      const points = await db.getUserPoints(ctx.user.id);
      if (!points || points.balance < 100) {
        throw new Error("Insufficient points");
      }
      
      // 扣除积分
      await db.deductPoints(ctx.user.id, 100, "game_reward", "Feed dragon");
      
      // 增加经验值
      const newExperience = dragon.experience + 50;
      let newLevel = dragon.level;
      
      // 升级逻辑（每 100 经验升 1 级）
      if (newExperience >= dragon.level * 100) {
        newLevel += 1;
      }
      
      await db.updateDragonPet(ctx.user.id, {
        experience: newExperience,
        level: newLevel,
        lastFedAt: new Date(),
      });
      
      return {
        success: true,
        newLevel,
        newExperience,
      };
    }),
    
    // 训练龙
    train: protectedProcedure
      .input(z.object({
        attribute: z.enum(["strength", "wisdom", "unity"]),
      }))
      .mutation(async ({ ctx, input }) => {
        const dragon = await db.getDragonPet(ctx.user.id);
        if (!dragon) {
          throw new Error("Dragon not found");
        }
        
        // 检查是否可以训练（每天只能训练一次）
        const lastTrained = dragon.lastTrainedAt;
        if (lastTrained) {
          const now = new Date();
          const diff = now.getTime() - lastTrained.getTime();
          if (diff < 24 * 60 * 60 * 1000) {
            throw new Error("Can only train once per day");
          }
        }
        
        // 增加属性
        const updates: any = {
          lastTrainedAt: new Date(),
        };
        
        updates[input.attribute] = dragon[input.attribute] + 1;
        
        await db.updateDragonPet(ctx.user.id, updates);
        
        return {
          success: true,
          newValue: updates[input.attribute],
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
