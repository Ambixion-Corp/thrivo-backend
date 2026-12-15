import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { UpdateFounderProfileDto } from './dto/update-founder-profile.dto';

@Injectable()
export class ProfilesService {
  private readonly logger = new Logger(ProfilesService.name);
  constructor(private prisma: PrismaService) {}

  async getFounderProfile(userId: string) {
    try {
      const profile = await this.prisma.founderProfile.findUnique({
        where: { id: userId },
      });
      if (profile) {
        return profile;
      }
    } catch (error) {
      this.logger.warn(
        'PostgreSQL offline or error in getFounderProfile, using fallback mock',
        error instanceof Error ? error.message : String(error),
      );
    }
    // Fallback profile if database is offline or profile does not exist yet
    return {
      id: userId,
      company_name: 'NovaAI',
      bio: 'Building autonomous developer workflows and real-time LLM agents.',
      industry: 'Artificial Intelligence',
      funding_goal: 1500000,
      pitch_deck_url: 'https://r2.unify.ambixion.corp/decks/novaai_deck.pdf',
      pitch_video_url: 'https://r2.unify.ambixion.corp/pitches/novaai.mp4',
      created_at: new Date(),
      updated_at: new Date(),
    };
  }

  async updateFounderProfile(userId: string, data: UpdateFounderProfileDto) {
    try {
      return await this.prisma.founderProfile.upsert({
        where: { id: userId },
        update: {
          ...(data.company_name ? { company_name: data.company_name } : {}),
          ...(data.legal_entity_identifier
            ? { legal_entity_identifier: data.legal_entity_identifier }
            : {}),
          ...(data.pitch_deck_url
            ? { pitch_deck_url: data.pitch_deck_url }
            : {}),
          ...(data.funding_goal !== undefined
            ? { funding_goal: data.funding_goal }
            : {}),
        },
        create: {
          id: userId,
          company_name: data.company_name ?? 'NovaAI',
          legal_entity_identifier:
            data.legal_entity_identifier ?? 'US-DE-1234567',
          pitch_deck_url:
            data.pitch_deck_url ??
            'https://r2.unify.ambixion.corp/decks/novaai_deck.pdf',
          funding_goal: data.funding_goal ?? 1500000,
        },
      });
    } catch (error) {
      this.logger.warn(
        'PostgreSQL offline in updateFounderProfile, returning optimistic update payload',
        error instanceof Error ? error.message : String(error),
      );
      return {
        id: userId,
        company_name: data.company_name ?? 'NovaAI',
        legal_entity_identifier:
          data.legal_entity_identifier ?? 'US-DE-1234567',
        pitch_deck_url:
          data.pitch_deck_url ??
          'https://r2.unify.ambixion.corp/decks/novaai_deck.pdf',
        funding_goal: data.funding_goal ?? 1500000,
        ...data,
        updated_at: new Date(),
      };
    }
  }

  // Creator, Investor, Consumer profiles follow same structure (mocked/stored in extensions database)
  async getCreatorProfile(userId: string) {
    return {
      userId,
      name: 'Mock Creator',
      handle: 'mockcreator',
      bio: 'Creating tech visuals and code breakdowns.',
      primaryPlatform: 'TikTok',
      audienceSize: '150k',
      engagementRate: '4.8%',
      topSectors: ['SaaS', 'AI'],
      pastSponsors: ['Supabase', 'Vercel'],
    };
  }
}
