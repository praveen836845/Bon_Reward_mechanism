"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RewardController = void 0;
const logger_1 = require("@/utils/logger");
class RewardController {
    constructor(rewardRepository) {
        this.rewardRepository = rewardRepository;
        this.logger = logger_1.Logger.getInstance();
        this.getUserRewards = async (req, res) => {
            try {
                const userId = req.params.userId;
                if (!userId) {
                    res.status(400).json({
                        success: false,
                        message: 'User ID is required'
                    });
                    return;
                }
                const rewards = await this.rewardRepository.findByUserId(userId);
                res.status(200).json({
                    success: true,
                    data: rewards,
                    message: 'Rewards retrieved successfully'
                });
            }
            catch (error) {
                this.logger.error('Error getting user rewards:', error);
                res.status(500).json({
                    success: false,
                    message: 'Failed to retrieve rewards',
                    error: error instanceof Error ? error.message : 'Unknown error'
                });
            }
        };
    }
}
exports.RewardController = RewardController;
//# sourceMappingURL=RewardController.js.map