import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);

  async onModuleInit() {
    try {
      await Promise.race([
        this.$connect(),
        new Promise((_, reject) => {
          setTimeout(() => reject(new Error('Tiempo de espera al conectar la base')), 8000);
        }),
      ]);
    } catch (error) {
      this.logger.error('La base no respondió al arrancar. El servicio sigue en línea.', error as Error);
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}

