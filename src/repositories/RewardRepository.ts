import { Reward, IRewardDocument } from '@/models/Reward';
import { IRewardRepository } from './interfaces/IRewardRepository';
import { IReward } from '@/types';
import { Logger } from '@/utils/logger';

export class RewardRepository implements IRewardRepository {
  private logger = Logger.getInstance();

  async create(rewardData: IReward): Promise<IReward> {
    try {
      const reward = new Reward(rewardData);
      const savedReward = await reward.save();
      this.logger.info(`Reward created for user: ${savedReward.userId}`);
      return savedReward.toObject();
    } catch (error) {
      this.logger.error('Error creating reward:', error);
      throw new Error('Failed to create reward');
    }
  }

  async findByUserId(userId: string): Promise<IReward[]> {
    try {
      const rewards = await Reward.find({ userId })
        .sort({ createdAt: -1 })
        .lean();
      return rewards;
    } catch (error) {
      this.logger.error('Error finding rewards by user ID:', error);
      throw new Error('Failed to find rewards');
    }
  }
}