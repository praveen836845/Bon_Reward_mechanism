import { Request, Response, NextFunction } from 'express';
import { Logger } from '@/utils/logger';
import { ApiResponse } from '@/types';

export class ErrorHandler {
  private static logger = Logger.getInstance();

  public static handle = (
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction
  ): void => {
    ErrorHandler.logger.error('Unhandled error:', error);

    const response: ApiResponse<null> = {
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
    };

    res.status(500).json(response);
  };

  public static notFound = (req: Request, res: Response): void => {
    const response: ApiResponse<null> = {
      success: false,
      message: `Route ${req.originalUrl} not found`
    };

    res.status(404).json(response);
  };
}
