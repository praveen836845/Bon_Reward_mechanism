import dotenv from 'dotenv';
import { DatabaseConfig } from '@/config/database';
import { UserRepository } from '@/repositories/UserRepository';
import { BillRepository } from '@/repositories/BillRepository';
import { Logger } from '@/utils/logger';
import { BillStatus } from '@/types';

dotenv.config();

class DataSeeder {
    private logger = Logger.getInstance();
    private userRepository = new UserRepository();
    private billRepository = new BillRepository();

    public async seed(): Promise<void> {
        try {
            this.logger.info('🌱 Starting data seeding...');

            // Connect to database
            const database = DatabaseConfig.getInstance();
            await database.connect();

            // Create sample user
            const user = await this.userRepository.create({
                email: 'john.doe@example.com',
                name: 'John Doe'
            });

            this.logger.info(`✅ Created user: ${user.email}`);

            // Create sample bills
            const userId = (user as any)._id.toString();
            const bills = [
                {
                    userId: userId,
                    amount: 150.00,
                    dueDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
                    status: BillStatus.PAID,
                    paymentDate: new Date(Date.now() - 32 * 24 * 60 * 60 * 1000) // Paid 2 days early
                },
                {
                    userId: userId,
                    amount: 200.00,
                    dueDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000), // 15 days ago
                    status: BillStatus.PAID,
                    paymentDate: new Date(Date.now() - 16 * 24 * 60 * 60 * 1000) // Paid 1 day early
                },
                {
                    userId: userId,
                    amount: 175.00,
                    dueDate: new Date('2025-09-13T23:59:59Z'), // Due today (Sept 13, 2025)
                    status: BillStatus.PENDING
                },
                {
                    userId: userId,
                    amount: 225.00,
                    dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
                    status: BillStatus.PENDING
                }
            ];

            for (const billData of bills) {
                const bill = await this.billRepository.create(billData);
                this.logger.info(`✅ Created bill: ${bill.amount} - Status: ${bill.status}`);
            }

            this.logger.info('🎉 Data seeding completed successfully!');
            this.logger.info(`👤 User ID for testing: ${userId}`);

        } catch (error) {
            this.logger.error('❌ Error seeding data:', error);
        } finally {
            process.exit(0);
        }
    }
}

// Run seeder
const seeder = new DataSeeder();
seeder.seed();