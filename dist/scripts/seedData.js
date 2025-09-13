"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const database_1 = require("@/config/database");
const UserRepository_1 = require("@/repositories/UserRepository");
const BillRepository_1 = require("@/repositories/BillRepository");
const logger_1 = require("@/utils/logger");
const types_1 = require("@/types");
dotenv_1.default.config();
class DataSeeder {
    constructor() {
        this.logger = logger_1.Logger.getInstance();
        this.userRepository = new UserRepository_1.UserRepository();
        this.billRepository = new BillRepository_1.BillRepository();
    }
    async seed() {
        try {
            this.logger.info('🌱 Starting data seeding...');
            // Connect to database
            const database = database_1.DatabaseConfig.getInstance();
            await database.connect();
            // Create sample user
            const user = await this.userRepository.create({
                email: 'john.doe@example.com',
                name: 'John Doe'
            });
            this.logger.info(`✅ Created user: ${user.email}`);
            // Create sample bills
            const userId = user._id.toString();
            const bills = [
                {
                    userId: userId,
                    amount: 150.00,
                    dueDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
                    status: types_1.BillStatus.PAID,
                    paymentDate: new Date(Date.now() - 32 * 24 * 60 * 60 * 1000) // Paid 2 days early
                },
                {
                    userId: userId,
                    amount: 200.00,
                    dueDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000), // 15 days ago
                    status: types_1.BillStatus.PAID,
                    paymentDate: new Date(Date.now() - 16 * 24 * 60 * 60 * 1000) // Paid 1 day early
                },
                {
                    userId: userId,
                    amount: 175.00,
                    dueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
                    status: types_1.BillStatus.PENDING
                },
                {
                    userId: userId,
                    amount: 225.00,
                    dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
                    status: types_1.BillStatus.PENDING
                }
            ];
            for (const billData of bills) {
                const bill = await this.billRepository.create(billData);
                this.logger.info(`✅ Created bill: ${bill.amount} - Status: ${bill.status}`);
            }
            this.logger.info('🎉 Data seeding completed successfully!');
            this.logger.info(`👤 User ID for testing: ${userId}`);
        }
        catch (error) {
            this.logger.error('❌ Error seeding data:', error);
        }
        finally {
            process.exit(0);
        }
    }
}
// Run seeder
const seeder = new DataSeeder();
seeder.seed();
//# sourceMappingURL=seedData.js.map