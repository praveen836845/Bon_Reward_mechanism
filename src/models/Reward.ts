import mongoose, { Document, Schema } from 'mongoose';
import { IReward, RewardType, RewardProvider, RewardStatus } from '@/types';

export interface IRewardDocument extends IReward, Document {}

const rewardSchema = new Schema<IRewardDocument>({
  userId: {
    type: String,
    required: true,
    index: true
  },
  type: {
    type: String,
    enum: Object.values(RewardType),
    required: true
  },
  provider: {
    type: String,
    enum: Object.values(RewardProvider),
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 1
  },
  code: {
    type: String,
    required: true,
    unique: true
  },
  status: {
    type: String,
    enum: Object.values(RewardStatus),
    default: RewardStatus.ACTIVE
  }
}, {
  timestamps: true,
  versionKey: false
});

// Indexes
rewardSchema.index({ userId: 1, createdAt: -1 });
rewardSchema.index({ code: 1 });
rewardSchema.index({ status: 1 });

export const Reward = mongoose.model<IRewardDocument>('Reward', rewardSchema);