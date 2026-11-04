import { IsString, IsOptional } from 'class-validator';

export class UpdateCreatorProfileDto {
  @IsOptional()
  @IsString()
  handle?: string;

  @IsOptional()
  @IsString()
  bio?: string;

  @IsOptional()
  @IsString()
  primary_platform?: string;

  @IsOptional()
  @IsString()
  audience_size?: string;

  @IsOptional()
  @IsString()
  engagement_rate?: string;

  @IsOptional()
  @IsString()
  top_sectors?: string;

  @IsOptional()
  @IsString()
  past_sponsors?: string;
}
