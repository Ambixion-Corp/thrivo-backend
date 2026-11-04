import { Controller, Get, Post, Param } from '@nestjs/common';
import { MonetizationService } from './monetization.service';

@Controller('monetization')
export class MonetizationController {
  constructor(private readonly monetizationService: MonetizationService) {}

  @Get('status/:userId')
  getStatus(@Param('userId') userId: string) {
    return this.monetizationService.getSubscriptionStatus(userId);
  }

  @Post('checkout/:userId')
  createCheckout(@Param('userId') userId: string) {
    return this.monetizationService.createCheckoutSession(userId);
  }

  @Post('upgrade/:userId')
  upgradeUser(@Param('userId') userId: string) {
    return this.monetizationService.upgradeUser(userId);
  }
}
