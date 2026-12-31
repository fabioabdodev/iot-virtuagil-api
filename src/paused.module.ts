import { Controller, Get, Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { PrismaService } from './prisma/prisma.service';

@Controller()
class PausedController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('health')
  async checkDatabase() {
    await this.prisma.$queryRaw`SELECT 1`;
    return { status: 'paused' };
  }
}

@Module({
  imports: [PrismaModule],
  controllers: [PausedController],
})
export class PausedModule {}
