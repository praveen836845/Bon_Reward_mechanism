import { IRewardService } from './interfaces/IRewardService';
import { IBillRepository } from '@/repositories/interfaces/IBillRepository';
import { IRewardRepository } from '@/repositories/interfaces/IRewardRepository';
import { IReward, BillStatus, RewardType, RewardProvider, RewardStatus } from '@/types';
import { v4 as uuidv4 } from 'uuid';
import { Logger } from '@/utils/logger';

export class RewardService implements IRewardService {
  private logger = Logger.getInstance();

  constructor(
    private billRepository: IBillRepository,
    private rewardRepository: IRewardRepository
  ) {}

  async checkEligibilityAndIssueReward(userId: string): Promise<IReward | null> {
    try {
      const isEligible = await this.isEligibleForReward(userId);
      
      if (!isEligible) {
        this.logger.info(`User ${userId} not eligible for reward`);
        return null;
      }

      const reward = await this.generateReward(userId);
      this.logger.info(`Reward issued to user ${userId}: ${reward.code}`);
      
      return reward;
    } catch (error) {
      this.logger.error('Error checking eligibility and issuing reward:', error);
      throw new Error('Failed to process reward');
    }
  }

  async isEligibleForReward(userId: string): Promise<boolean> {
    try {
      const lastThreeBills = await this.billRepository.findLastBillsByUserId(userId, 3);
      
      // Must have at least 3 bills
      if (lastThreeBills.length < 3) {
        return false;
      }

      // All last 3 bills must be paid on time
      const allPaidOnTime = lastThreeBills.every(bill => {
        if (bill.status !== BillStatus.PAID || !bill.paymentDate) {
          return false;
        }
        return bill.paymentDate <= bill.dueDate;
      });

      return allPaidOnTime;
    } catch (error) {
      this.logger.error('Error checking reward eligibility:', error);
      throw new Error('Failed to check eligibility');
    }
  }

  private async generateReward(userId: string): Promise<IReward> {
    const providers = Object.values(RewardProvider);
    const randomProvider = providers[Math.floor(Math.random() * providers.length)];
    const rewardAmount = 10; // $10 gift card

    const rewardData: IReward = {
      userId,
      type: RewardType.GIFT_CARD,
      provider: randomProvider,
      amount: rewardAmount,
      code: this.generateRewardCode(),
      status: RewardStatus.ACTIVE
    };

    return await this.rewardRepository.create(rewardData);
  }

  private generateRewardCode(): string {
    const prefix = 'BON';
    const randomPart = Math.random().toString(36).substring(2, 10).toUpperCase();
    return `${prefix}-${randomPart}`;
  }
}