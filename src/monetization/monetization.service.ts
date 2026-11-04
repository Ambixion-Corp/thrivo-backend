import { Injectable } from '@nestjs/common';

@Injectable()
export class MonetizationService {
  // Stub database of pro users
  private proUsers = new Set<string>();

  getSubscriptionStatus(userId: string) {
    return {
      userId,
      isPro: this.proUsers.has(userId),
      tier: this.proUsers.has(userId) ? 'Unify Pro' : 'Free',
      features: this.proUsers.has(userId)
        ? [
            'Advanced Analytics',
            'Profile Viewers',
            'Prioritized Inbox Routing',
            'Pro Badge',
          ]
        : [],
    };
  }

  createCheckoutSession(userId: string) {
    // In a real app, this would integrate with Stripe and return a checkout URL
    return {
      url: `/checkout/success?session_id=mock_session_${userId}`,
      mockSessionId: `mock_session_${userId}`,
    };
  }

  upgradeUser(userId: string) {
    this.proUsers.add(userId);
    return this.getSubscriptionStatus(userId);
  }
}
