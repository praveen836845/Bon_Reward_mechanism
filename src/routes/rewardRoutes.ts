import { Router } from 'express';
import { RewardController } from '@/controllers/RewardController';
import { RewardRepository } from '@/repositories/RewardRepository';

export class RewardRoutes {
  public router: Router;
  private rewardController!: RewardController;

  constructor() {
    this.router = Router();
    this.initializeDependencies();
    this.initializeRoutes();
  }

  private initializeDependencies(): void {
    const rewardRepository = new RewardRepository();
    this.rewardController = new RewardController(rewardRepository);
  }

  private initializeRoutes(): void {
    // GET /api/rewards/:userId - Get all rewards for a user
    this.router.get('/:userId', this.rewardController.getUserRewards);
  }
}
