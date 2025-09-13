"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.App = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const billRoutes_1 = require("@/routes/billRoutes");
const rewardRoutes_1 = require("@/routes/rewardRoutes");
const errorHandler_1 = require("@/middleware/errorHandler");
const rateLimiter_1 = require("@/middleware/rateLimiter");
const logger_1 = require("@/utils/logger");
class App {
    constructor() {
        this.logger = logger_1.Logger.getInstance();
        this.app = (0, express_1.default)();
        this.initializeMiddleware();
        this.initializeRoutes();
        this.initializeErrorHandling();
    }
    initializeMiddleware() {
        // Security middleware
        this.app.use((0, helmet_1.default)());
        this.app.use((0, cors_1.default)({
            origin: process.env.CORS_ORIGIN || '*',
            credentials: true
        }));
        // Rate limiting
        this.app.use(rateLimiter_1.RateLimiter.createLimiter());
        // Body parsing
        this.app.use(express_1.default.json({ limit: '10mb' }));
        this.app.use(express_1.default.urlencoded({ extended: true, limit: '10mb' }));
        // Health check
        this.app.get('/health', (req, res) => {
            res.status(200).json({
                success: true,
                message: 'BON Rewards System is healthy',
                timestamp: new Date().toISOString(),
                uptime: process.uptime()
            });
        });
        this.logger.info('Middleware initialized');
    }
    initializeRoutes() {
        const billRoutes = new billRoutes_1.BillRoutes();
        const rewardRoutes = new rewardRoutes_1.RewardRoutes();
        this.app.use('/api/bills', billRoutes.router);
        this.app.use('/api/rewards', rewardRoutes.router);
        this.logger.info('Routes initialized');
    }
    initializeErrorHandling() {
        // 404 handler
        this.app.use('*', errorHandler_1.ErrorHandler.notFound);
        // Global error handler
        this.app.use(errorHandler_1.ErrorHandler.handle);
        this.logger.info('Error handling initialized');
    }
}
exports.App = App;
//# sourceMappingURL=app.js.map