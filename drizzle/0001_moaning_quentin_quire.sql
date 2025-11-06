CREATE TABLE `checkins` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`checkinDate` varchar(10) NOT NULL,
	`consecutiveDays` int NOT NULL DEFAULT 1,
	`pointsEarned` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `checkins_id` PRIMARY KEY(`id`),
	CONSTRAINT `user_date_unique` UNIQUE(`userId`,`checkinDate`)
);
--> statement-breakpoint
CREATE TABLE `dragon_pets` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`name` varchar(64) NOT NULL,
	`level` int NOT NULL DEFAULT 1,
	`experience` int NOT NULL DEFAULT 0,
	`strength` int NOT NULL DEFAULT 10,
	`wisdom` int NOT NULL DEFAULT 10,
	`unity` int NOT NULL DEFAULT 10,
	`lastFedAt` timestamp,
	`lastTrainedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `dragon_pets_id` PRIMARY KEY(`id`),
	CONSTRAINT `user_id_unique` UNIQUE(`userId`)
);
--> statement-breakpoint
CREATE TABLE `holder_snapshots` (
	`id` int AUTO_INCREMENT NOT NULL,
	`snapshotDate` varchar(10) NOT NULL,
	`walletAddress` varchar(128) NOT NULL,
	`balance` varchar(64) NOT NULL,
	`holdingDays` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `holder_snapshots_id` PRIMARY KEY(`id`),
	CONSTRAINT `date_wallet_unique` UNIQUE(`snapshotDate`,`walletAddress`)
);
--> statement-breakpoint
CREATE TABLE `point_transactions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`amount` int NOT NULL,
	`type` enum('daily_checkin','consecutive_bonus','referral_reward','quiz_reward','game_reward','redeem','admin_adjust') NOT NULL,
	`description` text,
	`metadata` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `point_transactions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `referrals` (
	`id` int AUTO_INCREMENT NOT NULL,
	`referrerId` int NOT NULL,
	`refereeId` int NOT NULL,
	`rewardClaimed` boolean NOT NULL DEFAULT false,
	`refereeCompleted` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `referrals_id` PRIMARY KEY(`id`),
	CONSTRAINT `referee_unique` UNIQUE(`refereeId`)
);
--> statement-breakpoint
CREATE TABLE `reward_distributions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`batchId` varchar(64) NOT NULL,
	`rewardType` enum('diamond_hands','creator','community','special_event') NOT NULL,
	`userId` int NOT NULL,
	`walletAddress` varchar(128) NOT NULL,
	`amount` varchar(64) NOT NULL,
	`status` enum('pending','processing','completed','failed') NOT NULL DEFAULT 'pending',
	`txHash` varchar(128),
	`errorMessage` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `reward_distributions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_points` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`balance` int NOT NULL DEFAULT 0,
	`totalEarned` int NOT NULL DEFAULT 0,
	`totalSpent` int NOT NULL DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_points_id` PRIMARY KEY(`id`),
	CONSTRAINT `user_id_unique` UNIQUE(`userId`)
);
--> statement-breakpoint
ALTER TABLE `users` ADD `telegramId` varchar(64);--> statement-breakpoint
ALTER TABLE `users` ADD `telegramUsername` varchar(64);--> statement-breakpoint
ALTER TABLE `users` ADD `tonWalletAddress` varchar(128);--> statement-breakpoint
ALTER TABLE `users` ADD `referredBy` int;--> statement-breakpoint
ALTER TABLE `users` ADD `referralCode` varchar(32);--> statement-breakpoint
ALTER TABLE `users` ADD CONSTRAINT `users_referralCode_unique` UNIQUE(`referralCode`);--> statement-breakpoint
CREATE INDEX `user_id_idx` ON `checkins` (`userId`);--> statement-breakpoint
CREATE INDEX `snapshot_date_idx` ON `holder_snapshots` (`snapshotDate`);--> statement-breakpoint
CREATE INDEX `wallet_address_idx` ON `holder_snapshots` (`walletAddress`);--> statement-breakpoint
CREATE INDEX `user_id_idx` ON `point_transactions` (`userId`);--> statement-breakpoint
CREATE INDEX `type_idx` ON `point_transactions` (`type`);--> statement-breakpoint
CREATE INDEX `created_at_idx` ON `point_transactions` (`createdAt`);--> statement-breakpoint
CREATE INDEX `referrer_idx` ON `referrals` (`referrerId`);--> statement-breakpoint
CREATE INDEX `batch_id_idx` ON `reward_distributions` (`batchId`);--> statement-breakpoint
CREATE INDEX `user_id_idx` ON `reward_distributions` (`userId`);--> statement-breakpoint
CREATE INDEX `status_idx` ON `reward_distributions` (`status`);--> statement-breakpoint
CREATE INDEX `telegram_id_idx` ON `users` (`telegramId`);--> statement-breakpoint
CREATE INDEX `ton_wallet_idx` ON `users` (`tonWalletAddress`);