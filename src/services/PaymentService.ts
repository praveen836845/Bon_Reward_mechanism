import { IPaymentService } from '@/services/interfaces/IPaymentService';
import { PaymentRequest, PaymentResponse } from '@/types';
import { v4 as uuidv4 } from 'uuid';
import { Logger } from '@/utils/logger';

export class PaymentService implements IPaymentService {
  private logger = Logger.getInstance();

  async processPayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      this.logger.info(`Processing payment for bill: ${request.billId}`);

      // Mock payment processing with 95% success rate
      const isSuccessful = Math.random() > 0.05;

      if (isSuccessful) {
        const transactionId = uuidv4();
        this.logger.info(`Payment successful: ${transactionId}`);
        
        return {
          success: true,
          transactionId
        };
      } else {
        const errorMessage = 'Payment processing failed - insufficient funds';
        this.logger.warn(`Payment failed for bill: ${request.billId}`);
        
        return {
          success: false,
          error: errorMessage
        };
      }
    } catch (error) {
      this.logger.error('Payment service error:', error);
      return {
        success: false,
        error: 'Payment service unavailable'
      };
    }
  }
}
