
import {
  Inject,
  Injectable,
  Logger,
} from '@nestjs/common';

import { Redis } from '@upstash/redis';
import { REDIS_CLIENT } from '../../redis/redis.module';

@Injectable()
export class RedisCacheService {
  private readonly logger = new Logger(RedisCacheService.name);

  constructor(
    @Inject(REDIS_CLIENT)
    private readonly redis: Redis,
  ) {}

  async get<T>(key: string): Promise<T | null> {
    try {
      return await this.redis.get<T>(key);
    } catch (error) {
      this.logger.error(`Redis GET failed: ${key}`, error);
      return null;
    }
  }

  async set<T>(
    key: string,
    value: T,
    ttlSeconds = 600,
  ): Promise<boolean> {
    try {
      await this.redis.set(key, value, {
        ex: ttlSeconds,
      });

      return true;
    } catch (error) {
      this.logger.error(`Redis SET failed: ${key}`, error);
      return false;
    }
  }

  async del(key: string): Promise<boolean> {
    try {
      await this.redis.del(key);
      return true;
    } catch (error) {
      this.logger.error(`Redis DEL failed: ${key}`, error);
      return false;
    }
  }
}
