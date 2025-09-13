"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RateLimiter = void 0;
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
class RateLimiter {
    static createLimiter() {
        return (0, express_rate_limit_1.default)({
            windowMs: 15 * 60 * 1000, // 15 minutes
            max: 100, // Limit each IP to 100 requests per windowMs
            message: {
                success: false,
                message: 'Too many requests from this IP, please try again later.'
            },
            standardHeaders: true,
            legacyHeaders: false,
        });
    }
    static createPaymentLimiter() {
        return (0, express_rate_limit_1.default)({
            windowMs: 60 * 1000, // 1 minute
            max: 10, // Limit payment requests
            message: {
                success: false,
                message: 'Too many payment attempts, please try again later.'
            },
            standardHeaders: true,
            legacyHeaders: false,
        });
    }
}
exports.RateLimiter = RateLimiter;
//# sourceMappingURL=rateLimiter.js.map