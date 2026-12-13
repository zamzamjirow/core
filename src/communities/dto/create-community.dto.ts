import { IsOptional, IsString, Length, MaxLength } from 'class-validator';

export class CreateCommunityDto {
  @IsString()
  @Length(3, 50)
  name: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;
}