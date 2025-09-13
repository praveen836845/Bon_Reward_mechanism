"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RewardRepository = void 0;
const Reward_1 = require("@/models/Reward");
const logger_1 = require("@/utils/logger");
class RewardRepository {
    constructor() {
        this.logger = logger_1.Logger.getInstance();
    }
    async create(rewardData) {
        try {
            const reward = new Reward_1.Reward(rewardData);
            const savedReward = await reward.save();
            this.logger.info(`Reward created for user: ${savedReward.userId}`);
            return savedReward.toObject();
        }
        catch (error) {
            this.logger.error('Error creating reward:', error);
            throw new Error('Failed to create reward');
        }
    }
    async findByUserId(userId) {
        try {
            const rewards = await Reward_1.Reward.find({ userId })
                .sort({ createdAt: -1 })
                .lean();
            return rewards;
        }
        catch (error) {
            this.logger.error('Error finding rewards by user ID:', error);
            throw new Error('Failed to find rewards');
        }
    }
}
exports.RewardRepository = RewardRepository;
//# sourceMappingURL=RewardRepository.js.map