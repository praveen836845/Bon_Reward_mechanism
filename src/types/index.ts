export interface IUser {
    email: string;
    name: string;
    createdAt?: Date;
  }
  
  export interface IBill {
    userId: string;
    amount: number;
    dueDate: Date;
    paymentDate?: Date;
    status: BillStatus;
    createdAt?: Date;
  }
  
  export interface IReward {
    userId: string;
    type: RewardType;
    provider: RewardProvider;
    amount: number;
    code: string;
    issuedAt?: Date;
    status: RewardStatus;
  }
  
  export enum BillStatus {
    PENDING = 'pending',
    PAID = 'paid',
    OVERDUE = 'overdue'
  }
  
  export enum RewardType {
    GIFT_CARD = 'gift_card'
  }
  
  export enum RewardProvider {
    AMAZON = 'Amazon',
    STARBUCKS = 'Starbucks',
    TARGET = 'Target'
  }
  
  export enum RewardStatus {
    ACTIVE = 'active',
    REDEEMED = 'redeemed'
  }
  
  export interface PaymentRequest {
    billId: string;
    userId: string;
    amount: number;
    paymentMethod?: string;
  }
  
  export interface PaymentResponse {
    success: boolean;
    transactionId?: string;
    error?: string;
  }
  
  export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message: string;
    error?: string;
  }