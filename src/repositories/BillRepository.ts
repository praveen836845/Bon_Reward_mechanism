import { Bill, IBillDocument } from '@/models/Bill';
import { IBillRepository } from './interfaces/IBillRepository';
import { IBill } from '@/types';
import { Logger } from '@/utils/logger';

export class BillRepository implements IBillRepository {
  private logger = Logger.getInstance();

  async create(billData: IBill): Promise<IBill> {
    try {
      const bill = new Bill(billData);
      const savedBill = await bill.save();
      this.logger.info(`Bill created for user: ${savedBill.userId}`);
      return savedBill.toObject();
    } catch (error) {
      this.logger.error('Error creating bill:', error);
      throw new Error('Failed to create bill');
    }
  }

  async findById(id: string): Promise<IBill | null> {
    try {
      const bill = await Bill.findById(id).lean();
      return bill;
    } catch (error) {
      this.logger.error('Error finding bill by ID:', error);
      throw new Error('Failed to find bill');
    }
  }

  async findByUserId(userId: string): Promise<IBill[]> {
    try {
      const bills = await Bill.find({ userId })
        .sort({ createdAt: -1 })
        .lean();
      return bills;
    } catch (error) {
      this.logger.error('Error finding bills by user ID:', error);
      throw new Error('Failed to find bills');
    }
  }

  async findLastBillsByUserId(userId: string, limit: number): Promise<IBill[]> {
    try {
      const bills = await Bill.find({ userId })
        .sort({ createdAt: -1 })
        .limit(limit)
        .lean();
      return bills;
    } catch (error) {
      this.logger.error('Error finding last bills by user ID:', error);
      throw new Error('Failed to find last bills');
    }
  }

  async update(id: string, billData: Partial<IBill>): Promise<IBill | null> {
    try {
      const updatedBill = await Bill.findByIdAndUpdate(
        id,
        billData,
        { new: true }
      ).lean();
      
      if (updatedBill) {
        this.logger.info(`Bill updated: ${id}`);
      }
      
      return updatedBill;
    } catch (error) {
      this.logger.error('Error updating bill:', error);
      throw new Error('Failed to update bill');
    }
  }
}
