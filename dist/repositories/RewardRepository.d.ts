import { IRewardRepository } from './interfaces/IRewardRepository';
import { IReward } from '@/types';
export declare class RewardRepository implements IRewardRepository {
    private logger;
    create(rewardData: IReward): Promise<IReward>;
    findByUserId(userId: string): Promise<IReward[]>;
}
//# sourceMappingURL=RewardRepository.d.ts.map