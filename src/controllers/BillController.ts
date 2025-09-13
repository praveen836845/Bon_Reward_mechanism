import { Request, Response } from 'express';
import { IBillRepository } from '@/repositories/interfaces/IBillRepository';
import { IPaymentService } from '@/services/interfaces/IPaymentService';
import { IRewardService } from '@/services/interfaces/IRewardService';
import { PaymentRequest, ApiResponse, BillStatus } from '@/types';
import { Logger } from '@/utils/logger';
import Joi from 'joi';

export class BillController {
  private logger = Logger.getInstance();

  constructor(
    private billRepository: IBillRepository,
    private paymentService: IPaymentService,
    private rewardService: IRewardService
  ) {}

  public getUserBills = async (req: Request, res: Response): Promise<void> => {
    try {
      const userId = req.params.userId;
      
      if (!userId) {
        res.status(400).json({
          success: false,
          message: 'User ID is required'
        } as ApiResponse<null>);
        return;
      }

      const bills = await this.billRepository.findByUserId(userId);
      
      res.status(200).json({
        success: true,
        data: bills,
        message: 'Bills retrieved successfully'
      } as ApiResponse<typeof bills>);
      
    } catch (error) {
      this.logger.error('Error getting user bills:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve bills',
        error: error instanceof Error ? error.message : 'Unknown error'
      } as ApiResponse<null>);
    }
  };

  public payBill = async (req: Request, res: Response): Promise<void> => {
    try {
      const { error, value } = this.validatePaymentRequest(req.body);
      
      if (error) {
        res.status(400).json({
          success: false,
          message: 'Invalid payment request',
          error: error.details[0].message
        } as ApiResponse<null>);
        return;
      }
         
      const paymentRequest: PaymentRequest = value as PaymentRequest;
      const bill = await this.billRepository.findById(paymentRequest.billId);
      
      if (!bill) {
        res.status(404).json({
          success: false,
          message: 'Bill not found'
        } as ApiResponse<null>);
        return;
      }

      // Validate that the bill belongs to the specified user
      if (bill.userId !== paymentRequest.userId) {
        res.status(403).json({
          success: false,
          message: 'Bill does not belong to the specified user'
        } as ApiResponse<null>);
        return;
      }

      // Validate that the payment amount matches the bill amount
      if (bill.amount !== paymentRequest.amount) {
        res.status(400).json({
          success: false,
          message: `Payment amount $${paymentRequest.amount} does not match bill amount $${bill.amount}`
        } as ApiResponse<null>);
        return;
      }

      if (bill.status === BillStatus.PAID) {
        res.status(400).json({
          success: false,
          message: 'Bill is already paid'
        } as ApiResponse<null>);
        return;
      }

      // Process payment
      const paymentResult = await this.paymentService.processPayment(paymentRequest);
      
      if (!paymentResult.success) {
        res.status(400).json({
          success: false,
          message: 'Payment failed',
          error: paymentResult.error
        } as ApiResponse<null>);
        return;
      }

      // Update bill status
      const updatedBill = await this.billRepository.update(paymentRequest.billId, {
        status: BillStatus.PAID,
        paymentDate: new Date()
      });

      if (!updatedBill) {
        res.status(500).json({
          success: false,
          message: 'Failed to update bill status'
        } as ApiResponse<null>);
        return;
      }

      // Check for reward eligibility
      const reward = await this.rewardService.checkEligibilityAndIssueReward(bill.userId);

      res.status(200).json({
        success: true,
        data: {
          bill: updatedBill,
          payment: paymentResult,
          reward: reward
        },
        message: reward ? 'Payment successful and reward issued!' : 'Payment successful'
      } as ApiResponse<any>);

    } catch (error) {
      this.logger.error('Error processing payment:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to process payment',
        error: error instanceof Error ? error.message : 'Unknown error'
      } as ApiResponse<null>);
    }
  };

  private validatePaymentRequest(body: any): { error?: any; value?: PaymentRequest } {
    const schema = Joi.object({
      billId: Joi.string().required(),
      userId: Joi.string().required(),
      amount: Joi.number().positive().required(),
      paymentMethod: Joi.string().optional()
    });

    return schema.validate(body);
  }
}