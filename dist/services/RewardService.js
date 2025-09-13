"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RewardService = void 0;
const types_1 = require("@/types");
const logger_1 = require("@/utils/logger");
class RewardService {
    constructor(billRepository, rewardRepository) {
        this.billRepository = billRepository;
        this.rewardRepository = rewardRepository;
        this.logger = logger_1.Logger.getInstance();
    }
    async checkEligibilityAndIssueReward(userId) {
        try {
            const isEligible = await this.isEligibleForReward(userId);
            if (!isEligible) {
                this.logger.info(`User ${userId} not eligible for reward`);
                return null;
            }
            const reward = await this.generateReward(userId);
            this.logger.info(`Reward issued to user ${userId}: ${reward.code}`);
            return reward;
        }
        catch (error) {
            this.logger.error('Error checking eligibility and issuing reward:', error);
            throw new Error('Failed to process reward');
        }
    }
    async isEligibleForReward(userId) {
        try {
            const lastThreeBills = await this.billRepository.findLastBillsByUserId(userId, 3);
            // Must have at least 3 bills
            if (lastThreeBills.length < 3) {
                return false;
            }
            // All last 3 bills must be paid on time
            const allPaidOnTime = lastThreeBills.every(bill => {
                if (bill.status !== types_1.BillStatus.PAID || !bill.paymentDate) {
                    return false;
                }
                return bill.paymentDate <= bill.dueDate;
            });
            return allPaidOnTime;
        }
        catch (error) {
            this.logger.error('Error checking reward eligibility:', error);
            throw new Error('Failed to check eligibility');
        }
    }
    async generateReward(userId) {
        const providers = Object.values(types_1.RewardProvider);
        const randomProvider = providers[Math.floor(Math.random() * providers.length)];
        const rewardAmount = 10; // $10 gift card
        const rewardData = {
            userId,
            type: types_1.RewardType.GIFT_CARD,
            provider: randomProvider,
            amount: rewardAmount,
            code: this.generateRewardCode(),
            status: types_1.RewardStatus.ACTIVE
        };
        return await this.rewardRepository.create(rewardData);
    }
    generateRewardCode() {
        const prefix = 'BON';
        const randomPart = Math.random().toString(36).substring(2, 10).toUpperCase();
        return `${prefix}-${randomPart}`;
    }
}
exports.RewardService = RewardService;
//# sourceMappingURL=RewardService.js.map