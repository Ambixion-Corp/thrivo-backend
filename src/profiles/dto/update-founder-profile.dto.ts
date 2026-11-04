import { IsString, IsOptional, IsUrl, IsNumber } from 'class-validator';

export class UpdateFounderProfileDto {
  @IsOptional()
  @IsString()
  company_name?: string;

  @IsOptional()
  @IsString()
  legal_entity_identifier?: string;

  @IsOptional()
  @IsUrl()
  pitch_deck_url?: string;

  @IsOptional()
  @IsNumber()
  funding_goal?: number;

  @IsOptional()
  @IsString()
  startup_description?: string;

  @IsOptional()
  @IsString()
  industry?: string;

  @IsOptional()
  @IsString()
  stage?: string;

  @IsOptional()
  @IsUrl()
  website_url?: string;

  @IsOptional()
  @IsUrl()
  logo_url?: string;
}
