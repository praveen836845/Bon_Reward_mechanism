import { User, IUserDocument } from '@/models/User';
import { IUserRepository } from './interfaces/IUserRepository';
import { IUser } from '@/types';
import { Logger } from '@/utils/logger';

export class UserRepository implements IUserRepository {
  private logger = Logger.getInstance();

  async create(userData: IUser): Promise<IUser> {
    try {
      const user = new User(userData);
      const savedUser = await user.save();
      this.logger.info(`User created: ${savedUser.email}`);
      return savedUser.toObject();
    } catch (error) {
      this.logger.error('Error creating user:', error);
      throw new Error('Failed to create user');
    }
  }

  async findById(id: string): Promise<IUser | null> {
    try {
      const user = await User.findById(id).lean();
      return user;
    } catch (error) {
      this.logger.error('Error finding user by ID:', error);
      throw new Error('Failed to find user');
    }
  }

  async findByEmail(email: string): Promise<IUser | null> {
    try {
      const user = await User.findOne({ email }).lean();
      return user;
    } catch (error) {
      this.logger.error('Error finding user by email:', error);
      throw new Error('Failed to find user');
    }
  }
}