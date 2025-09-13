import mongoose, { Document } from 'mongoose';
import { IReward } from '@/types';
export interface IRewardDocument extends IReward, Document {
}
export declare const Reward: mongoose.Model<IRewardDocument, {}, {}, {}, mongoose.Document<unknown, {}, IRewardDocument> & IRewardDocument & {
    _id: mongoose.Types.ObjectId;
}, any>;
//# sourceMappingURL=Reward.d.ts.map