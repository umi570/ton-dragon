import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, index, unique } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  
  // Telegram 相关信息
  telegramId: varchar("telegramId", { length: 64 }),
  telegramUsername: varchar("telegramUsername", { length: 64 }),
  
  // TON 钱包地址
  tonWalletAddress: varchar("tonWalletAddress", { length: 128 }),
  
  // 推荐人
  referredBy: int("referredBy"),
  referralCode: varchar("referralCode", { length: 32 }).unique(),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
}, (table) => ({
  telegramIdIdx: index("telegram_id_idx").on(table.telegramId),
  tonWalletIdx: index("ton_wallet_idx").on(table.tonWalletAddress),
}));

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * 用户积分表
 */
export const userPoints = mysqlTable("user_points", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  
  // 积分余额
  balance: int("balance").default(0).notNull(),
  
  // 累计获得积分
  totalEarned: int("totalEarned").default(0).notNull(),
  
  // 累计消费积分
  totalSpent: int("totalSpent").default(0).notNull(),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  userIdIdx: unique("user_id_unique").on(table.userId),
}));

export type UserPoints = typeof userPoints.$inferSelect;
export type InsertUserPoints = typeof userPoints.$inferInsert;

/**
 * 积分交易记录表
 */
export const pointTransactions = mysqlTable("point_transactions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  
  // 积分变化量（正数为增加，负数为减少）
  amount: int("amount").notNull(),
  
  // 交易类型
  type: mysqlEnum("type", [
    "daily_checkin",      // 每日签到
    "consecutive_bonus",  // 连续签到奖励
    "referral_reward",    // 推荐奖励
    "quiz_reward",        // 问答奖励
    "game_reward",        // 游戏奖励
    "redeem",            // 兑换
    "admin_adjust",      // 管理员调整
  ]).notNull(),
  
  // 描述
  description: text("description"),
  
  // 相关数据（JSON 格式）
  metadata: text("metadata"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("user_id_idx").on(table.userId),
  typeIdx: index("type_idx").on(table.type),
  createdAtIdx: index("created_at_idx").on(table.createdAt),
}));

export type PointTransaction = typeof pointTransactions.$inferSelect;
export type InsertPointTransaction = typeof pointTransactions.$inferInsert;

/**
 * 签到记录表
 */
export const checkins = mysqlTable("checkins", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  
  // 签到日期（YYYY-MM-DD）
  checkinDate: varchar("checkinDate", { length: 10 }).notNull(),
  
  // 连续签到天数
  consecutiveDays: int("consecutiveDays").default(1).notNull(),
  
  // 获得的积分
  pointsEarned: int("pointsEarned").notNull(),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  userDateIdx: unique("user_date_unique").on(table.userId, table.checkinDate),
  userIdIdx: index("user_id_idx").on(table.userId),
}));

export type Checkin = typeof checkins.$inferSelect;
export type InsertCheckin = typeof checkins.$inferInsert;

/**
 * 推荐关系表
 */
export const referrals = mysqlTable("referrals", {
  id: int("id").autoincrement().primaryKey(),
  
  // 推荐人 ID
  referrerId: int("referrerId").notNull(),
  
  // 被推荐人 ID
  refereeId: int("refereeId").notNull(),
  
  // 推荐奖励是否已发放
  rewardClaimed: boolean("rewardClaimed").default(false).notNull(),
  
  // 被推荐人是否完成任务
  refereeCompleted: boolean("refereeCompleted").default(false).notNull(),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  referrerIdx: index("referrer_idx").on(table.referrerId),
  refereeIdx: unique("referee_unique").on(table.refereeId),
}));

export type Referral = typeof referrals.$inferSelect;
export type InsertReferral = typeof referrals.$inferInsert;

/**
 * 奖励发放记录表
 */
export const rewardDistributions = mysqlTable("reward_distributions", {
  id: int("id").autoincrement().primaryKey(),
  
  // 批次号
  batchId: varchar("batchId", { length: 64 }).notNull(),
  
  // 奖励类型
  rewardType: mysqlEnum("rewardType", [
    "diamond_hands",     // 钻石手奖励
    "creator",          // 创作者奖励
    "community",        // 社区贡献奖励
    "special_event",    // 特殊活动奖励
  ]).notNull(),
  
  // 用户 ID
  userId: int("userId").notNull(),
  
  // TON 钱包地址
  walletAddress: varchar("walletAddress", { length: 128 }).notNull(),
  
  // DRAGON 代币数量
  amount: varchar("amount", { length: 64 }).notNull(),
  
  // 发放状态
  status: mysqlEnum("status", ["pending", "processing", "completed", "failed"]).default("pending").notNull(),
  
  // 交易哈希
  txHash: varchar("txHash", { length: 128 }),
  
  // 错误信息
  errorMessage: text("errorMessage"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  batchIdIdx: index("batch_id_idx").on(table.batchId),
  userIdIdx: index("user_id_idx").on(table.userId),
  statusIdx: index("status_idx").on(table.status),
}));

export type RewardDistribution = typeof rewardDistributions.$inferSelect;
export type InsertRewardDistribution = typeof rewardDistributions.$inferInsert;

/**
 * 持有者快照表（用于钻石手奖励计算）
 */
export const holderSnapshots = mysqlTable("holder_snapshots", {
  id: int("id").autoincrement().primaryKey(),
  
  // 快照日期（YYYY-MM-DD）
  snapshotDate: varchar("snapshotDate", { length: 10 }).notNull(),
  
  // TON 钱包地址
  walletAddress: varchar("walletAddress", { length: 128 }).notNull(),
  
  // 持有数量
  balance: varchar("balance", { length: 64 }).notNull(),
  
  // 持有天数
  holdingDays: int("holdingDays").default(1).notNull(),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  dateWalletIdx: unique("date_wallet_unique").on(table.snapshotDate, table.walletAddress),
  snapshotDateIdx: index("snapshot_date_idx").on(table.snapshotDate),
  walletAddressIdx: index("wallet_address_idx").on(table.walletAddress),
}));

export type HolderSnapshot = typeof holderSnapshots.$inferSelect;
export type InsertHolderSnapshot = typeof holderSnapshots.$inferInsert;

/**
 * 游戏数据表（龙的养成）
 */
export const dragonPets = mysqlTable("dragon_pets", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  
  // 龙的名字
  name: varchar("name", { length: 64 }).notNull(),
  
  // 龙的等级
  level: int("level").default(1).notNull(),
  
  // 经验值
  experience: int("experience").default(0).notNull(),
  
  // 龙的属性
  strength: int("strength").default(10).notNull(),
  wisdom: int("wisdom").default(10).notNull(),
  unity: int("unity").default(10).notNull(),
  
  // 最后喂食时间
  lastFedAt: timestamp("lastFedAt"),
  
  // 最后训练时间
  lastTrainedAt: timestamp("lastTrainedAt"),
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  userIdIdx: unique("user_id_unique").on(table.userId),
}));

export type DragonPet = typeof dragonPets.$inferSelect;
export type InsertDragonPet = typeof dragonPets.$inferInsert;
