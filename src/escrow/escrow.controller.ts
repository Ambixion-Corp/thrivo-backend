import {
  Controller,
  Post,
  Body,
  UseGuards,
  Req,
  Param,
  Get,
} from '@nestjs/common';
import { EscrowService } from './escrow.service';
import { AuthGuard } from '../auth/auth.guard';

@Controller('escrow')
@UseGuards(AuthGuard)
export class EscrowController {
  constructor(private readonly escrowService: EscrowService) {}

  @Post('initiate')
  async initiateEscrow(
    @Req() req: any,
    @Body()
    body: {
      payeeId: string;
      amount: number;
      currency?: string;
      milestoneDescription: string;
    },
  ) {
    return {
      id: 'mock-escrow-id',
      payerId: req.user?.userId || 'payer',
      payeeId: body.payeeId,
      amount: body.amount,
      currency: body.currency || 'USD',
      status: 'INITIATED',
      milestoneDescription: body.milestoneDescription,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  @Post(':escrowId/fund')
  async fundEscrow(
    @Param('escrowId') escrowId: string,
    @Body() body: { paymentMethodId: string },
  ) {
    return {
      id: escrowId,
      status: 'FUNDED',
    };
  }

  @Post(':escrowId/release')
  async releaseEscrow(@Param('escrowId') escrowId: string) {
    return {
      id: escrowId,
      status: 'RELEASED',
    };
  }

  @Post(':escrowId/refund')
  async refundEscrow(@Param('escrowId') escrowId: string) {
    return {
      id: escrowId,
      status: 'REFUNDED',
    };
  }

  @Get('verify')
  async verifyLedger() {
    return {
      isValid: await this.escrowService.verifyLedgerIntegrity(),
    };
  }
}
