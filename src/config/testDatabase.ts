import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { Logger } from '@/utils/logger';

export class TestDatabaseConfig {
  private static instance: TestDatabaseConfig;
  private mongoServer?: MongoMemoryServer;
  private logger = Logger.getInstance();

  private constructor() {}

  public static getInstance(): TestDatabaseConfig {
    if (!TestDatabaseConfig.instance) {
      TestDatabaseConfig.instance = new TestDatabaseConfig();
    }
    return TestDatabaseConfig.instance;
  }

  public async connect(): Promise<void> {
    try {
      // Start in-memory MongoDB server
      this.mongoServer = await MongoMemoryServer.create();
      const mongoUri = this.mongoServer.getUri();
      
      await mongoose.connect(mongoUri, {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
      });

      this.logger.info('✅ Connected to in-memory MongoDB successfully');

      mongoose.connection.on('error', (error) => {
        this.logger.error('MongoDB connection error:', error);
      });

      mongoose.connection.on('disconnected', () => {
        this.logger.warn('MongoDB disconnected');
      });

    } catch (error) {
      this.logger.error('Failed to connect to in-memory MongoDB:', error);
      process.exit(1);
    }
  }

  public async disconnect(): Promise<void> {
    try {
      await mongoose.disconnect();
      if (this.mongoServer) {
        await this.mongoServer.stop();
      }
      this.logger.info('Disconnected from in-memory MongoDB');
    } catch (error) {
      this.logger.error('Error disconnecting from MongoDB:', error);
    }
  }
}
