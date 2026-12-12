import {
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
  Matches,
} from 'class-validator';

export class CreateRoleDto {
  @IsString()
  @MinLength(3)
  @MaxLength(50)
  @Matches(/^[A-Z][A-Z0-9_]*$/, {
    message: 'Role name must be uppercase with underscores',
  })
  name: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  description?: string;
}