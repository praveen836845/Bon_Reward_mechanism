"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const app_1 = require("@/app");
const database_1 = require("@/config/database");
const logger_1 = require("@/utils/logger");
// Load environment variables
dotenv_1.default.config();
class Server {
    constructor() {
        this.logger = logger_1.Logger.getInstance();
        this.port = parseInt(process.env.PORT || '3000', 10);
        this.app = new app_1.App();
    }
    async start() {
        try {
            // Connect to database
            const database = database_1.DatabaseConfig.getInstance();
            await database.connect();
            // Start server
            this.app.app.listen(this.port, () => {
                this.logger.info(`🚀 BON Rewards System running on port ${this.port}`);
                this.logger.info(`📊 Health check: http://localhost:${this.port}/health`);
                this.logger.info(`🏠 Environment: ${process.env.NODE_ENV || 'development'}`);
            });
            // Graceful shutdown
            this.setupGracefulShutdown();
        }
        catch (error) {
            this.logger.error('Failed to start server:', error);
            process.exit(1);
        }
    }
    setupGracefulShutdown() {
        const gracefulShutdown = async (signal) => {
            this.logger.info(`Received ${signal}, starting graceful shutdown...`);
            try {
                const database = database_1.DatabaseConfig.getInstance();
                await database.disconnect();
                this.logger.info('✅ Graceful shutdown completed');
                process.exit(0);
            }
            catch (error) {
                this.logger.error('Error during shutdown:', error);
                process.exit(1);
            }
        };
        process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
        process.on('SIGINT', () => gracefulShutdown('SIGINT'));
    }
}
// Start the server
const server = new Server();
server.start().catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
});
//# sourceMappingURL=server.js.map