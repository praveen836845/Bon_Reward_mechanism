import mongoose, { Document, Schema } from 'mongoose';
import { IBill, BillStatus } from '../types/index';

export interface IBillDocument extends IBill, Document {}

const billSchema = new Schema<IBillDocument>({
  userId: {
    type: String,
    required: true,
    index: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0.01
  },
  dueDate: {
    type: Date,
    required: true,
    index: true
  },
  paymentDate: {
    type: Date,
    default: null
  },
  status: {
    type: String,
    enum: Object.values(BillStatus),
    default: BillStatus.PENDING,
    index: true
  }
}, {
  timestamps: true,
  versionKey: false
});

billSchema.index({ userId: 1, createdAt: -1 });
billSchema.index({ userId: 1, status: 1 });
billSchema.index({ dueDate: 1, status: 1 });

export const Bill = mongoose.model<IBillDocument>('Bill', billSchema);