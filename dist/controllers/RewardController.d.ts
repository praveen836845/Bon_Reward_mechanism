import { Request, Response } from 'express';
import { IRewardRepository } from '@/repositories/interfaces/IRewardRepository';
export declare class RewardController {
    private rewardRepository;
    private logger;
    constructor(rewardRepository: IRewardRepository);
    getUserRewards: (req: Request, res: Response) => Promise<void>;
}
//# sourceMappingURL=RewardController.d.ts.map