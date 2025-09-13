import { IReward } from '@/types';

export interface IRewardRepository {
  create(reward: IReward): Promise<IReward>;
  findByUserId(userId: string): Promise<IReward[]>;
}
