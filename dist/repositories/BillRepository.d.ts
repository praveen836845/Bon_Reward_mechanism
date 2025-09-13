import { IBillRepository } from './interfaces/IBillRepository';
import { IBill } from '@/types';
export declare class BillRepository implements IBillRepository {
    private logger;
    create(billData: IBill): Promise<IBill>;
    findById(id: string): Promise<IBill | null>;
    findByUserId(userId: string): Promise<IBill[]>;
    findLastBillsByUserId(userId: string, limit: number): Promise<IBill[]>;
    update(id: string, billData: Partial<IBill>): Promise<IBill | null>;
}
//# sourceMappingURL=BillRepository.d.ts.map