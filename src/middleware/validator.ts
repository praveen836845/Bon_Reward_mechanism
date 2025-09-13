import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import { ApiResponse } from '@/types';

export class Validator {
  public static validateObjectId(
    req: Request,
    res: Response,
    next: NextFunction
  ): void {
    const { userId, billId } = req.params;
    const idToValidate = userId || billId;

    if (!idToValidate) {
      res.status(400).json({
        success: false,
        message: 'ID parameter is required'
      } as ApiResponse<null>);
      return;
    }

    // Simple MongoDB ObjectId validation
    const objectIdRegex = /^[0-9a-fA-F]{24}$/;
    if (!objectIdRegex.test(idToValidate)) {
      res.status(400).json({
        success: false,
        message: 'Invalid ID format'
      } as ApiResponse<null>);
      return;
    }

    next();
  }
}