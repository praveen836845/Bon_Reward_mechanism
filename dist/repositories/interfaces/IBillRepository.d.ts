import { IBill } from '@/types';
export interface IBillRepository {
    create(bill: IBill): Promise<IBill>;
    findById(id: string): Promise<IBill | null>;
    findByUserId(userId: string): Promise<IBill[]>;
    findLastBillsByUserId(userId: string, limit: number): Promise<IBill[]>;
    update(id: string, bill: Partial<IBill>): Promise<IBill | null>;
}
//# sourceMappingURL=IBillRepository.d.ts.map