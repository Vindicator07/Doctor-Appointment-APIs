import { Transform } from 'class-transformer';
import { IsOptional, IsPositive } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class PaginationDto {
  @ApiPropertyOptional({
    example: 1,
    description: 'Page number (optional, must be positive)',
  })
  @IsOptional()
  @IsPositive()
  @Transform(({ value }) => parseInt(String(value), 10), {
    toClassOnly: true,
  })
  page?: number;

  @ApiPropertyOptional({
    example: 10,
    description: 'Items per page (optional, must be positive)',
  })
  @IsOptional()
  @IsPositive()
  @Transform(({ value }) => parseInt(String(value), 10), {
    toClassOnly: true,
  })
  limit?: number;
}
