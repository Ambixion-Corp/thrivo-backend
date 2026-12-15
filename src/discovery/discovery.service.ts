import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class DiscoveryService {
  private readonly logger = new Logger(DiscoveryService.name);
  constructor(private prisma: PrismaService) {}

  async getStartups(page = 1, limit = 10) {
    try {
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
    } catch (error) {
      this.logger.warn(
        'PostgreSQL offline or unreachable; using fallback mock startups',
        error instanceof Error ? error.message : String(error),
      );
      const fallbackStartups = [
        {
          id: '1',
          company_name: 'NovaAI',
          bio: 'Autonomous developer workflows & real-time LLM agents.',
          industry: 'Artificial Intelligence',
          funding_goal: 1500000,
          pitch_deck_url: 'https://r2.unify.ambixion.corp/decks/novaai.pdf',
          pitch_video_url: 'https://r2.unify.ambixion.corp/pitches/novaai.mp4',
        },
        {
          id: '2',
          company_name: 'HyperScale',
          bio: 'Sub-millisecond distributed state synchronization engine.',
          industry: 'Cloud Infrastructure',
          funding_goal: 3000000,
          pitch_deck_url: 'https://r2.unify.ambixion.corp/decks/hyperscale.pdf',
          pitch_video_url:
            'https://r2.unify.ambixion.corp/pitches/hyperscale.mp4',
        },
        {
          id: '3',
          company_name: 'DevFlow',
          bio: 'Collaborative terminal environments for distributed engineering teams.',
          industry: 'Developer Tools',
          funding_goal: 1000000,
          pitch_deck_url: 'https://r2.unify.ambixion.corp/decks/devflow.pdf',
          pitch_video_url: 'https://r2.unify.ambixion.corp/pitches/devflow.mp4',
        },
      ];
      return {
        data: fallbackStartups,
        meta: {
          total: fallbackStartups.length,
          page: 1,
          limit,
          totalPages: 1,
        },
      };
    }
  }

  async getMatches(investorId: string) {
    try {
      // 1. Get the investor's preferences
      const investor = await this.prisma.investorProfile.findUnique({
        where: { id: investorId },
      });

      if (!investor) {
        throw new NotFoundException('Investor profile not found');
      }

      // 2. Find matching startups (Basic algorithm for MVP)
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
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      this.logger.warn(
        'PostgreSQL offline or unreachable; using fallback mock matches',
        error instanceof Error ? error.message : String(error),
      );
      return [
        {
          id: '1',
          company_name: 'NovaAI',
          bio: 'Autonomous developer workflows & real-time LLM agents.',
          industry: 'Artificial Intelligence',
          funding_goal: 1500000,
        },
        {
          id: '2',
          company_name: 'HyperScale',
          bio: 'Sub-millisecond distributed state synchronization engine.',
          industry: 'Cloud Infrastructure',
          funding_goal: 3000000,
        },
      ];
    }
  }
}
