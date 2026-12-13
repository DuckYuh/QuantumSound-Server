
import {
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';

@Injectable()
export class AppService {
  constructor(private readonly prisma: PrismaService) {}

  getHello(): string {
    return 'Hello World!';
  }

  async health() {
    try {
      // Check PostgreSQL connection and generate database activity
      await this.prisma.$queryRaw`SELECT 1`;

      return {
        status: 'ok',
        services: {
          api: 'ok',
          database: 'ok',
        },
        uptime: process.uptime(),
        timestamp: new Date(),
      };
    } catch {
      throw new ServiceUnavailableException({
        status: 'error',
        services: {
          api: 'ok',
          database: 'unavailable',
        },
        timestamp: new Date(),
      });
    }
  }
}
