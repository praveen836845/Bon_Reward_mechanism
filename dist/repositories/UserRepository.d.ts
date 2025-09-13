import { IUserRepository } from './interfaces/IUserRepository';
import { IUser } from '@/types';
export declare class UserRepository implements IUserRepository {
    private logger;
    create(userData: IUser): Promise<IUser>;
    findById(id: string): Promise<IUser | null>;
    findByEmail(email: string): Promise<IUser | null>;
}
//# sourceMappingURL=UserRepository.d.ts.map