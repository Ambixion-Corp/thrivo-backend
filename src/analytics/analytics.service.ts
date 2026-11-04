import { Injectable } from '@nestjs/common';

@Injectable()
export class AnalyticsService {
  getProfileMetrics(userId: string) {
    // Generate some mock time-series data for the dashboard
    const days = 7;
    const views = Array.from(
      { length: days },
      () => Math.floor(Math.random() * 50) + 10,
    );
    const clicks = views.map((v) =>
      Math.floor(v * (Math.random() * 0.4 + 0.1)),
    );

    return {
      userId,
      totalViews: views.reduce((a, b) => a + b, 0),
      totalClicks: clicks.reduce((a, b) => a + b, 0),
      timeSeries: {
        dates: Array.from({ length: days }, (_, i) => {
          const d = new Date();
          d.setDate(d.getDate() - (days - 1 - i));
          return d.toISOString().split('T')[0];
        }),
        views,
        clicks,
      },
      recentVisitors: [
        {
          name: 'Alex Rivera',
          role: 'Investor',
          timestamp: new Date().toISOString(),
        },
        {
          name: 'Sarah Chen',
          role: 'Founder',
          timestamp: new Date(Date.now() - 3600000).toISOString(),
        },
      ],
    };
  }
}
