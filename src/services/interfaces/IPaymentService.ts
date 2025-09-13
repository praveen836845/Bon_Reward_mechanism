import { PaymentRequest, PaymentResponse } from '@/types';

export interface IPaymentService {
  processPayment(request: PaymentRequest): Promise<PaymentResponse>;
}
