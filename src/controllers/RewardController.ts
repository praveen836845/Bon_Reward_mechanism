import { Request, Response } from 'express';
import { IRewardRepository } from '@/repositories/interfaces/IRewardRepository';
import { ApiResponse } from '@/types';
import { Logger } from '@/utils/logger';

export class RewardController {
  private logger = Logger.getInstance();

  constructor(private rewardRepository: IRewardRepository) {}

  public getUserRewards = async (req: Request, res: Response): Promise<void> => {
    try {
      const userId = req.params.userId;
      
      if (!userId) {
        res.status(400).json({
          success: false,
          message: 'User ID is required'
        } as ApiResponse<null>);
        return;
      }

      const rewards = await this.rewardRepository.findByUserId(userId);
      
      res.status(200).json({
        success: true,
        data: rewards,
        message: 'Rewards retrieved successfully'
      } as ApiResponse<typeof rewards>);
      
    } catch (error) {
      this.logger.error('Error getting user rewards:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve rewards',
        error: error instanceof Error ? error.message : 'Unknown error'
      } as ApiResponse<null>);
    }
  };
}
