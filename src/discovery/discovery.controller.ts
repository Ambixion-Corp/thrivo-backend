import { Controller, Get, Query, UseGuards, Req } from '@nestjs/common';
import { DiscoveryService } from './discovery.service';
import { AuthGuard } from '../auth/auth.guard';

@Controller('feed')
@UseGuards(AuthGuard)
export class DiscoveryController {
  constructor(private readonly discoveryService: DiscoveryService) {}

  @Get()
  async getDiscoveryFeed(
    @Req() req: any,
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '20',
  ) {
    // Calling discovery service to get personalized feed based on user role
    // For now we mock the implementation to align with controller interfaces
    return {
      items: [],
      nextPage: null,
    };
  }
}
