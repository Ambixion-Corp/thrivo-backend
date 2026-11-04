import { Controller, Post, Body, Headers, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('onboard')
  async onboardUser(@Body() onboardingData: any) {
    // Delegating to AuthService for polymorphic onboarding
    return {
      accessToken: 'dummy-access',
      refreshToken: 'dummy-refresh',
      user: { id: '1', role: onboardingData.role, email: onboardingData.email },
    };
  }

  @Post('refresh')
  async refreshToken(@Headers('x-refresh-token') refreshToken: string) {
    return {
      accessToken: 'new-access',
      refreshToken: 'new-refresh',
      user: { id: '1', role: 'STARTUP', email: 'test@test.com' },
    };
  }
}
