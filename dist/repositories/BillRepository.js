"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillRepository = void 0;
const Bill_1 = require("@/models/Bill");
const logger_1 = require("@/utils/logger");
class BillRepository {
    constructor() {
        this.logger = logger_1.Logger.getInstance();
    }
    async create(billData) {
        try {
            const bill = new Bill_1.Bill(billData);
            const savedBill = await bill.save();
            this.logger.info(`Bill created for user: ${savedBill.userId}`);
            return savedBill.toObject();
        }
        catch (error) {
            this.logger.error('Error creating bill:', error);
            throw new Error('Failed to create bill');
        }
    }
    async findById(id) {
        try {
            const bill = await Bill_1.Bill.findById(id).lean();
            return bill;
        }
        catch (error) {
            this.logger.error('Error finding bill by ID:', error);
            throw new Error('Failed to find bill');
        }
    }
    async findByUserId(userId) {
        try {
            const bills = await Bill_1.Bill.find({ userId })
                .sort({ createdAt: -1 })
                .lean();
            return bills;
        }
        catch (error) {
            this.logger.error('Error finding bills by user ID:', error);
            throw new Error('Failed to find bills');
        }
    }
    async findLastBillsByUserId(userId, limit) {
        try {
            const bills = await Bill_1.Bill.find({ userId })
                .sort({ createdAt: -1 })
                .limit(limit)
                .lean();
            return bills;
        }
        catch (error) {
            this.logger.error('Error finding last bills by user ID:', error);
            throw new Error('Failed to find last bills');
        }
    }
    async update(id, billData) {
        try {
            const updatedBill = await Bill_1.Bill.findByIdAndUpdate(id, billData, { new: true }).lean();
            if (updatedBill) {
                this.logger.info(`Bill updated: ${id}`);
            }
            return updatedBill;
        }
        catch (error) {
            this.logger.error('Error updating bill:', error);
            throw new Error('Failed to update bill');
        }
    }
}
exports.BillRepository = BillRepository;
//# sourceMappingURL=BillRepository.js.map