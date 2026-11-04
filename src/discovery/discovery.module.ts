import { Module, forwardRef } from '@nestjs/common';
import { DiscoveryService } from './discovery.service';
import { DiscoveryController } from './discovery.controller';
import { PrismaService } from '../prisma.service';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [forwardRef(() => AuthModule)],
  controllers: [DiscoveryController],
  providers: [DiscoveryService, PrismaService],
})
export class DiscoveryModule {}
