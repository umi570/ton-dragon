import { eq, desc, and, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, 
  users,
  userPoints,
  pointTransactions,
  checkins,
  referrals,
  rewardDistributions,
  holderSnapshots,
  dragonPets,
  InsertUserPoints,
  InsertPointTransaction,
  InsertCheckin,
  InsertReferral,
  InsertRewardDistribution,
  InsertHolderSnapshot,
  InsertDragonPet
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod", "telegramId", "telegramUsername", "tonWalletAddress", "referralCode"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }
    if (user.referredBy !== undefined) {
      values.referredBy = user.referredBy;
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getUserByTelegramId(telegramId: string) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(users).where(eq(users.telegramId, telegramId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getUserByReferralCode(referralCode: string) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(users).where(eq(users.referralCode, referralCode)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ========== 用户积分相关 ==========

export async function getUserPoints(userId: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(userPoints).where(eq(userPoints.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function initUserPoints(userId: number) {
  const db = await getDb();
  if (!db) return;
  
  await db.insert(userPoints).values({
    userId,
    balance: 0,
    totalEarned: 0,
    totalSpent: 0,
  }).onDuplicateKeyUpdate({
    set: { userId },
  });
}

export async function addPoints(userId: number, amount: number, type: InsertPointTransaction['type'], description?: string, metadata?: string) {
  const db = await getDb();
  if (!db) return;
  
  await db.transaction(async (tx) => {
    // 更新积分余额
    await tx.insert(userPoints).values({
      userId,
      balance: amount,
      totalEarned: amount,
      totalSpent: 0,
    }).onDuplicateKeyUpdate({
      set: {
        balance: sql`balance + ${amount}`,
        totalEarned: sql`totalEarned + ${amount}`,
      },
    });
    
    // 记录交易
    await tx.insert(pointTransactions).values({
      userId,
      amount,
      type,
      description,
      metadata,
    });
  });
}

export async function deductPoints(userId: number, amount: number, type: InsertPointTransaction['type'], description?: string, metadata?: string) {
  const db = await getDb();
  if (!db) return;
  
  await db.transaction(async (tx) => {
    // 更新积分余额
    await tx.insert(userPoints).values({
      userId,
      balance: -amount,
      totalEarned: 0,
      totalSpent: amount,
    }).onDuplicateKeyUpdate({
      set: {
        balance: sql`balance - ${amount}`,
        totalSpent: sql`totalSpent + ${amount}`,
      },
    });
    
    // 记录交易
    await tx.insert(pointTransactions).values({
      userId,
      amount: -amount,
      type,
      description,
      metadata,
    });
  });
}

export async function getPointTransactions(userId: number, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select()
    .from(pointTransactions)
    .where(eq(pointTransactions.userId, userId))
    .orderBy(desc(pointTransactions.createdAt))
    .limit(limit);
}

export async function getTopPointsUsers(limit: number = 100) {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select({
    userId: userPoints.userId,
    balance: userPoints.balance,
    totalEarned: userPoints.totalEarned,
    userName: users.name,
    telegramUsername: users.telegramUsername,
  })
    .from(userPoints)
    .leftJoin(users, eq(userPoints.userId, users.id))
    .orderBy(desc(userPoints.balance))
    .limit(limit);
}

// ========== 签到相关 ==========

export async function getTodayCheckin(userId: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const today = new Date().toISOString().split('T')[0];
  const result = await db.select()
    .from(checkins)
    .where(and(
      eq(checkins.userId, userId),
      eq(checkins.checkinDate, today)
    ))
    .limit(1);
  
  return result.length > 0 ? result[0] : undefined;
}

export async function getLastCheckin(userId: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select()
    .from(checkins)
    .where(eq(checkins.userId, userId))
    .orderBy(desc(checkins.checkinDate))
    .limit(1);
  
  return result.length > 0 ? result[0] : undefined;
}

export async function createCheckin(data: InsertCheckin) {
  const db = await getDb();
  if (!db) return;
  
  await db.insert(checkins).values(data);
}

export async function getUserCheckinStats(userId: number) {
  const db = await getDb();
  if (!db) return { totalDays: 0, currentStreak: 0 };
  
  const allCheckins = await db.select()
    .from(checkins)
    .where(eq(checkins.userId, userId))
    .orderBy(desc(checkins.checkinDate));
  
  const totalDays = allCheckins.length;
  
  // 计算当前连续签到天数
  let currentStreak = 0;
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  
  if (allCheckins.length > 0) {
    const lastCheckinDate = allCheckins[0].checkinDate;
    if (lastCheckinDate === today || lastCheckinDate === yesterday) {
      currentStreak = allCheckins[0].consecutiveDays;
    }
  }
  
  return { totalDays, currentStreak };
}

// ========== 推荐相关 ==========

export async function createReferral(referrerId: number, refereeId: number) {
  const db = await getDb();
  if (!db) return;
  
  await db.insert(referrals).values({
    referrerId,
    refereeId,
    rewardClaimed: false,
    refereeCompleted: false,
  });
}

export async function getReferralsByReferrer(referrerId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select()
    .from(referrals)
    .where(eq(referrals.referrerId, referrerId));
}

export async function getReferralByReferee(refereeId: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select()
    .from(referrals)
    .where(eq(referrals.refereeId, refereeId))
    .limit(1);
  
  return result.length > 0 ? result[0] : undefined;
}

export async function updateReferralStatus(refereeId: number, updates: { rewardClaimed?: boolean; refereeCompleted?: boolean }) {
  const db = await getDb();
  if (!db) return;
  
  await db.update(referrals)
    .set(updates)
    .where(eq(referrals.refereeId, refereeId));
}

// ========== 龙的养成游戏相关 ==========

export async function getDragonPet(userId: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select()
    .from(dragonPets)
    .where(eq(dragonPets.userId, userId))
    .limit(1);
  
  return result.length > 0 ? result[0] : undefined;
}

export async function createDragonPet(data: InsertDragonPet) {
  const db = await getDb();
  if (!db) return;
  
  await db.insert(dragonPets).values(data);
}

export async function updateDragonPet(userId: number, updates: Partial<InsertDragonPet>) {
  const db = await getDb();
  if (!db) return;
  
  await db.update(dragonPets)
    .set(updates)
    .where(eq(dragonPets.userId, userId));
}

// ========== 奖励相关 ==========

export async function getPendingRewards(userId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select()
    .from(rewardDistributions)
    .where(and(
      eq(rewardDistributions.userId, userId),
      eq(rewardDistributions.status, "pending")
    ))
    .orderBy(desc(rewardDistributions.createdAt));
}

export async function getRewardById(rewardId: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select()
    .from(rewardDistributions)
    .where(eq(rewardDistributions.id, rewardId))
    .limit(1);
  
  return result.length > 0 ? result[0] : undefined;
}

export async function markRewardAsClaimed(rewardId: number) {
  const db = await getDb();
  if (!db) return;
  
  await db.update(rewardDistributions)
    .set({ 
      status: "completed",
      updatedAt: new Date(),
    })
    .where(eq(rewardDistributions.id, rewardId));
}

export async function getRewardHistory(userId: number, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select()
    .from(rewardDistributions)
    .where(eq(rewardDistributions.userId, userId))
    .orderBy(desc(rewardDistributions.createdAt))
    .limit(limit);
}

export async function createReward(data: InsertRewardDistribution) {
  const db = await getDb();
  if (!db) return;
  
  await db.insert(rewardDistributions).values(data);
}
