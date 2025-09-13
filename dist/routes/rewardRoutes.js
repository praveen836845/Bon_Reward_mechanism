"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RewardRoutes = void 0;
const express_1 = require("express");
const RewardController_1 = require("@/controllers/RewardController");
const RewardRepository_1 = require("@/repositories/RewardRepository");
class RewardRoutes {
    constructor() {
        this.router = (0, express_1.Router)();
        this.initializeDependencies();
        this.initializeRoutes();
    }
    initializeDependencies() {
        const rewardRepository = new RewardRepository_1.RewardRepository();
        this.rewardController = new RewardController_1.RewardController(rewardRepository);
    }
    initializeRoutes() {
        // GET /api/rewards/:userId - Get all rewards for a user
        this.router.get('/:userId', this.rewardController.getUserRewards);
    }
}
exports.RewardRoutes = RewardRoutes;
//# sourceMappingURL=rewardRoutes.js.map