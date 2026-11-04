import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class DiscoveryService {
  constructor(private prisma: PrismaService) {}

  async getStartups(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const startups = await this.prisma.founderProfile.findMany({
      skip,
      take: limit,
      orderBy: {
        company_name: 'asc', // Or some other engagement metric later
      },
    });

    const total = await this.prisma.founderProfile.count();

    return {
      data: startups,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getMatches(investorId: string) {
    // 1. Get the investor's preferences
    const investor = await this.prisma.investorProfile.findUnique({
      where: { id: investorId },
    });

    if (!investor) {
      throw new NotFoundException('Investor profile not found');
    }

    // 2. Find matching startups (Basic algorithm for MVP)
    // - funding_goal <= max_check_size
    // - industry matches focus_sectors (simplified to basic string match for now)

    const matches = await this.prisma.founderProfile.findMany({
      where: {
        funding_goal: {
          lte: investor.max_check_size,
        },
      },
      orderBy: {
        funding_goal: 'desc',
      },
      take: 20, // Return top 20 matches
    });

    return matches;
  }
}
