"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillRoutes = void 0;
const express_1 = require("express");
const BillController_1 = require("@/controllers/BillController");
const BillRepository_1 = require("@/repositories/BillRepository");
const PaymentService_1 = require("@/services/PaymentService");
const RewardService_1 = require("@/services/RewardService");
const RewardRepository_1 = require("@/repositories/RewardRepository");
class BillRoutes {
    constructor() {
        this.router = (0, express_1.Router)();
        this.initializeDependencies();
        this.initializeRoutes();
    }
    initializeDependencies() {
        const billRepository = new BillRepository_1.BillRepository();
        const rewardRepository = new RewardRepository_1.RewardRepository();
        const paymentService = new PaymentService_1.PaymentService();
        const rewardService = new RewardService_1.RewardService(billRepository, rewardRepository);
        this.billController = new BillController_1.BillController(billRepository, paymentService, rewardService);
    }
    initializeRoutes() {
        // GET /api/bills/:userId - Get all bills for a user
        this.router.get('/:userId', this.billController.getUserBills);
        // POST /api/bills/pay - Pay a bill
        this.router.post('/pay', this.billController.payBill);
    }
}
exports.BillRoutes = BillRoutes;
//# sourceMappingURL=billRoutes.js.map