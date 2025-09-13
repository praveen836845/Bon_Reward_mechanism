import dotenv from 'dotenv';
import { App } from '@/app';
import { DatabaseConfig } from '@/config/database';
import { Logger } from '@/utils/logger';

// Load environment variables
dotenv.config();

class Server {
  private app: App;
  private logger = Logger.getInstance();
  private port: number;

  constructor() {
    this.port = parseInt(process.env.PORT || '3000', 10);
    this.app = new App();
  }

  public async start(): Promise<void> {
    try {
      // Connect to database
      const database = DatabaseConfig.getInstance();
      await database.connect();

      // Start server
      this.app.app.listen(this.port, () => {
        this.logger.info(`🚀 BON Rewards System running on port ${this.port}`);
        this.logger.info(`📊 Health check: http://localhost:${this.port}/health`);
        this.logger.info(`🏠 Environment: ${process.env.NODE_ENV || 'development'}`);
      });

      // Graceful shutdown
      this.setupGracefulShutdown();

    } catch (error) {
      this.logger.error('Failed to start server:', error);
      process.exit(1);
    }
  }

  private setupGracefulShutdown(): void {
    const gracefulShutdown = async (signal: string) => {
      this.logger.info(`Received ${signal}, starting graceful shutdown...`);
      
      try {
        const database = DatabaseConfig.getInstance();
        await database.disconnect();
        this.logger.info('✅ Graceful shutdown completed');
        process.exit(0);
      } catch (error) {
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