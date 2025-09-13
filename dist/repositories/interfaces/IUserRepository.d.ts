import { IUser } from '@/types';
export interface IUserRepository {
    create(user: IUser): Promise<IUser>;
    findById(id: string): Promise<IUser | null>;
    findByEmail(email: string): Promise<IUser | null>;
}
//# sourceMappingURL=IUserRepository.d.ts.map