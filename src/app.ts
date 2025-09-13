import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { BillRoutes } from '@/routes/billRoutes';
import { RewardRoutes } from '@/routes/rewardRoutes';
import { ErrorHandler } from '@/middleware/errorHandler';
import { RateLimiter } from '@/middleware/rateLimiter';
import { Logger } from '@/utils/logger';

export class App {
  public app: Application;
  private logger = Logger.getInstance();

  constructor() {
    this.app = express();
    this.initializeMiddleware();
    this.initializeRoutes();
    this.initializeErrorHandling();
  }

  private initializeMiddleware(): void {
    // Security middleware
    this.app.use(helmet());
    this.app.use(cors({
      origin: process.env.CORS_ORIGIN || '*',
      credentials: true
    }));

    // Rate limiting
    this.app.use(RateLimiter.createLimiter());

    // Body parsing
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));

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

  private initializeRoutes(): void {
    const billRoutes = new BillRoutes();
    const rewardRoutes = new RewardRoutes();

    this.app.use('/api/bills', billRoutes.router);
    this.app.use('/api/rewards', rewardRoutes.router);

    this.logger.info('Routes initialized');
  }

  private initializeErrorHandling(): void {
    // 404 handler
    this.app.use('*', ErrorHandler.notFound);

    // Global error handler
    this.app.use(ErrorHandler.handle);

    this.logger.info('Error handling initialized');
  }
}