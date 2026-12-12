import {
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
  Matches,
} from 'class-validator';

export class UpdateRoleDto {
  @IsOptional()
  @IsString()
  @MinLength(3)
  @MaxLength(50)
  @Matches(/^[A-Z][A-Z0-9_]*$/)
  name?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;
}