import { ProfilesService } from './profiles.service';
interface AuthenticatedRequest {
    user: {
        userId: string;
        [key: string]: unknown;
    };
}
export declare class ProfilesController {
    private readonly profilesService;
    constructor(profilesService: ProfilesService);
    getFounder(req: AuthenticatedRequest): Promise<{
        id: string;
        company_name: string;
        legal_entity_identifier: string;
        pitch_deck_url: string;
        funding_goal: import("@prisma/client-runtime-utils").Decimal;
        startup_description: string | null;
        industry: string | null;
        stage: string | null;
        website_url: string | null;
        logo_url: string | null;
    }>;
    updateFounder(req: AuthenticatedRequest, body: Record<string, unknown>): Promise<{
        id: string;
        company_name: string;
        legal_entity_identifier: string;
        pitch_deck_url: string;
        funding_goal: import("@prisma/client-runtime-utils").Decimal;
        startup_description: string | null;
        industry: string | null;
        stage: string | null;
        website_url: string | null;
        logo_url: string | null;
    }>;
    getCreator(req: AuthenticatedRequest): Promise<{
        userId: string;
        name: string;
        handle: string;
        bio: string;
        primaryPlatform: string;
        audienceSize: string;
        engagementRate: string;
        topSectors: string[];
        pastSponsors: string[];
    }>;
}
export {};
