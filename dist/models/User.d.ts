import mongoose, { Document } from 'mongoose';
import { IUser } from '@/types';
export interface IUserDocument extends IUser, Document {
}
export declare const User: mongoose.Model<IUserDocument, {}, {}, {}, mongoose.Document<unknown, {}, IUserDocument> & IUserDocument & {
    _id: mongoose.Types.ObjectId;
}, any>;
//# sourceMappingURL=User.d.ts.map