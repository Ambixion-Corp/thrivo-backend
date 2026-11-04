import { Controller, Get, Param } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('metrics/:userId')
  getMetrics(@Param('userId') userId: string) {
    return this.analyticsService.getProfileMetrics(userId);
  }
}
