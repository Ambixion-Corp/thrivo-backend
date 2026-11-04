import { IsString, IsOptional, IsNumber } from 'class-validator';

export class UpdateInvestorProfileDto {
  @IsOptional()
  @IsString()
  fund_name?: string;

  @IsOptional()
  @IsString()
  tagline?: string;

  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @IsNumber()
  aum?: number;

  @IsOptional()
  @IsString()
  focus_sectors?: string;

  @IsOptional()
  @IsNumber()
  min_check_size?: number;

  @IsOptional()
  @IsNumber()
  max_check_size?: number;
}
