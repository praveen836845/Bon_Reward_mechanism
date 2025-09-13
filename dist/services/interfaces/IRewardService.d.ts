import { IReward } from '@/types';
export interface IRewardService {
    checkEligibilityAndIssueReward(userId: string): Promise<IReward | null>;
    isEligibleForReward(userId: string): Promise<boolean>;
}
//# sourceMappingURL=IRewardService.d.ts.map