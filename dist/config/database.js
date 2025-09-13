"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseConfig = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const logger_1 = require("../utils/logger");
class DatabaseConfig {
    constructor() {
        this.logger = logger_1.Logger.getInstance();
    }
    static getInstance() {
        if (!DatabaseConfig.instance) {
            DatabaseConfig.instance = new DatabaseConfig();
        }
        return DatabaseConfig.instance;
    }
    async connect() {
        try {
            const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/bon-rewards';
            await mongoose_1.default.connect(mongoUri, {
                maxPoolSize: 10,
                serverSelectionTimeoutMS: 5000,
                socketTimeoutMS: 45000,
            });
            this.logger.info('✅ Connected to MongoDB successfully');
            mongoose_1.default.connection.on('error', (error) => {
                this.logger.error('MongoDB connection error:', error);
            });
            mongoose_1.default.connection.on('disconnected', () => {
                this.logger.warn('MongoDB disconnected');
            });
        }
        catch (error) {
            this.logger.error('Failed to connect to MongoDB:', error);
            process.exit(1);
        }
    }
    async disconnect() {
        try {
            await mongoose_1.default.disconnect();
            this.logger.info('Disconnected from MongoDB');
        }
        catch (error) {
            this.logger.error('Error disconnecting from MongoDB:', error);
        }
    }
}
exports.DatabaseConfig = DatabaseConfig;
//# sourceMappingURL=database.js.map