import { Module } from '@nestjs/common';
import { EscrowService } from './escrow.service';
import { EscrowController } from './escrow.controller';
import { AuthModule } from '../auth/auth.module';
import { PrismaService } from '../prisma.service';

@Module({
  imports: [AuthModule],
  controllers: [EscrowController],
  providers: [EscrowService, PrismaService],
  exports: [EscrowService],
})
export class EscrowModule {}
