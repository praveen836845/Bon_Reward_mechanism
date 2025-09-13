"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Validator = void 0;
class Validator {
    static validateObjectId(req, res, next) {
        const { userId, billId } = req.params;
        const idToValidate = userId || billId;
        if (!idToValidate) {
            res.status(400).json({
                success: false,
                message: 'ID parameter is required'
            });
            return;
        }
        // Simple MongoDB ObjectId validation
        const objectIdRegex = /^[0-9a-fA-F]{24}$/;
        if (!objectIdRegex.test(idToValidate)) {
            res.status(400).json({
                success: false,
                message: 'Invalid ID format'
            });
            return;
        }
        next();
    }
}
exports.Validator = Validator;
//# sourceMappingURL=validator.js.map