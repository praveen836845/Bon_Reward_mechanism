import { Router } from 'express';
import { BillController } from '@/controllers/BillController';
import { BillRepository } from '@/repositories/BillRepository';
import { PaymentService } from '@/services/PaymentService';
import { RewardService } from '@/services/RewardService';
import { RewardRepository } from '@/repositories/RewardRepository';

export class BillRoutes {
  public router: Router;
  private billController!: BillController;

  constructor() {
    this.router = Router();
    this.initializeDependencies();
    this.initializeRoutes();
  }

  private initializeDependencies(): void {
    const billRepository = new BillRepository();
    const rewardRepository = new RewardRepository();
    const paymentService = new PaymentService();
    const rewardService = new RewardService(billRepository, rewardRepository);
    
    this.billController = new BillController(
      billRepository,
      paymentService,
      rewardService
    );
  }

  private initializeRoutes(): void {
    // GET /api/bills/:userId - Get all bills for a user
    this.router.get('/:userId', this.billController.getUserBills);
    
    // POST /api/bills/pay - Pay a bill
    this.router.post('/pay', this.billController.payBill);
  }
}
