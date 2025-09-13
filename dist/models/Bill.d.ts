import mongoose, { Document } from 'mongoose';
import { IBill } from '../types/index';
export interface IBillDocument extends IBill, Document {
}
export declare const Bill: mongoose.Model<IBillDocument, {}, {}, {}, mongoose.Document<unknown, {}, IBillDocument> & IBillDocument & {
    _id: mongoose.Types.ObjectId;
}, any>;
//# sourceMappingURL=Bill.d.ts.map