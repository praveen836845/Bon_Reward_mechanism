import { IRewardService } from './interfaces/IRewardService';
import { IBillRepository } from '@/repositories/interfaces/IBillRepository';
import { IRewardRepository } from '@/repositories/interfaces/IRewardRepository';
import { IReward } from '@/types';
export declare class RewardService implements IRewardService {
    private billRepository;
    private rewardRepository;
    private logger;
    constructor(billRepository: IBillRepository, rewardRepository: IRewardRepository);
    checkEligibilityAndIssueReward(userId: string): Promise<IReward | null>;
    isEligibleForReward(userId: string): Promise<boolean>;
    private generateReward;
    private generateRewardCode;
}
//# sourceMappingURL=RewardService.d.ts.map