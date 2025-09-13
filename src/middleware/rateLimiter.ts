import rateLimit from 'express-rate-limit';

export class RateLimiter {
  public static createLimiter() {
    return rateLimit({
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

  public static createPaymentLimiter() {
    return rateLimit({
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