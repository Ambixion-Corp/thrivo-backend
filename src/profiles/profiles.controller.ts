import { Controller, Get, Post, Body, UseGuards, Req } from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { AuthGuard } from '../auth/auth.guard';

interface AuthenticatedRequest {
  user: {
    userId: string;
    [key: string]: unknown;
  };
}

@Controller('profiles')
@UseGuards(AuthGuard)
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}

  @Get('founder')
  async getFounder(@Req() req: AuthenticatedRequest) {
    return this.profilesService.getFounderProfile(req.user.userId);
  }

  @Post('founder')
  async updateFounder(
    @Req() req: AuthenticatedRequest,
    @Body() body: Record<string, unknown>,
  ) {
    return this.profilesService.updateFounderProfile(req.user.userId, body);
  }

  @Get('creator')
  async getCreator(@Req() req: AuthenticatedRequest) {
    return this.profilesService.getCreatorProfile(req.user.userId);
  }
}
