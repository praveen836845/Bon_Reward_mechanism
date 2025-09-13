"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorHandler = void 0;
const logger_1 = require("@/utils/logger");
class ErrorHandler {
}
exports.ErrorHandler = ErrorHandler;
ErrorHandler.logger = logger_1.Logger.getInstance();
ErrorHandler.handle = (error, req, res, next) => {
    ErrorHandler.logger.error('Unhandled error:', error);
    const response = {
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    };
    res.status(500).json(response);
};
ErrorHandler.notFound = (req, res) => {
    const response = {
        success: false,
        message: `Route ${req.originalUrl} not found`
    };
    res.status(404).json(response);
};
//# sourceMappingURL=errorHandler.js.map