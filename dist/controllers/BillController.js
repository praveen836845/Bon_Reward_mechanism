"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillController = void 0;
const types_1 = require("@/types");
const logger_1 = require("@/utils/logger");
const joi_1 = __importDefault(require("joi"));
class BillController {
    constructor(billRepository, paymentService, rewardService) {
        this.billRepository = billRepository;
        this.paymentService = paymentService;
        this.rewardService = rewardService;
        this.logger = logger_1.Logger.getInstance();
        this.getUserBills = async (req, res) => {
            try {
                const userId = req.params.userId;
                if (!userId) {
                    res.status(400).json({
                        success: false,
                        message: 'User ID is required'
                    });
                    return;
                }
                const bills = await this.billRepository.findByUserId(userId);
                res.status(200).json({
                    success: true,
                    data: bills,
                    message: 'Bills retrieved successfully'
                });
            }
            catch (error) {
                this.logger.error('Error getting user bills:', error);
                res.status(500).json({
                    success: false,
                    message: 'Failed to retrieve bills',
                    error: error instanceof Error ? error.message : 'Unknown error'
                });
            }
        };
        this.payBill = async (req, res) => {
            try {
                const { error, value } = this.validatePaymentRequest(req.body);
                if (error) {
                    res.status(400).json({
                        success: false,
                        message: 'Invalid payment request',
                        error: error.details[0].message
                    });
                    return;
                }
                const paymentRequest = value;
                const bill = await this.billRepository.findById(paymentRequest.billId);
                if (!bill) {
                    res.status(404).json({
                        success: false,
                        message: 'Bill not found'
                    });
                    return;
                }
                if (bill.status === types_1.BillStatus.PAID) {
                    res.status(400).json({
                        success: false,
                        message: 'Bill is already paid'
                    });
                    return;
                }
                // Process payment
                const paymentResult = await this.paymentService.processPayment(paymentRequest);
                if (!paymentResult.success) {
                    res.status(400).json({
                        success: false,
                        message: 'Payment failed',
                        error: paymentResult.error
                    });
                    return;
                }
                // Update bill status
                const updatedBill = await this.billRepository.update(paymentRequest.billId, {
                    status: types_1.BillStatus.PAID,
                    paymentDate: new Date()
                });
                if (!updatedBill) {
                    res.status(500).json({
                        success: false,
                        message: 'Failed to update bill status'
                    });
                    return;
                }
                // Check for reward eligibility
                const reward = await this.rewardService.checkEligibilityAndIssueReward(bill.userId);
                res.status(200).json({
                    success: true,
                    data: {
                        bill: updatedBill,
                        payment: paymentResult,
                        reward: reward
                    },
                    message: reward ? 'Payment successful and reward issued!' : 'Payment successful'
                });
            }
            catch (error) {
                this.logger.error('Error processing payment:', error);
                res.status(500).json({
                    success: false,
                    message: 'Failed to process payment',
                    error: error instanceof Error ? error.message : 'Unknown error'
                });
            }
        };
    }
    validatePaymentRequest(body) {
        const schema = joi_1.default.object({
            billId: joi_1.default.string().required(),
            paymentMethod: joi_1.default.string().optional()
        });
        return schema.validate(body);
    }
}
exports.BillController = BillController;
//# sourceMappingURL=BillController.js.map