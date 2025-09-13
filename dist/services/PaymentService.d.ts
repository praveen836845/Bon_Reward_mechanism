import { IPaymentService } from './interfaces/IPaymentService';
import { PaymentRequest, PaymentResponse } from '@/types';
export declare class PaymentService implements IPaymentService {
    private logger;
    processPayment(request: PaymentRequest): Promise<PaymentResponse>;
}
//# sourceMappingURL=PaymentService.d.ts.map