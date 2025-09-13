import { Request, Response } from 'express';
import { IBillRepository } from '@/repositories/interfaces/IBillRepository';
import { IPaymentService } from '@/services/interfaces/IPaymentService';
import { IRewardService } from '@/services/interfaces/IRewardService';
export declare class BillController {
    private billRepository;
    private paymentService;
    private rewardService;
    private logger;
    constructor(billRepository: IBillRepository, paymentService: IPaymentService, rewardService: IRewardService);
    getUserBills: (req: Request, res: Response) => Promise<void>;
    payBill: (req: Request, res: Response) => Promise<void>;
    private validatePaymentRequest;
}
//# sourceMappingURL=BillController.d.ts.map