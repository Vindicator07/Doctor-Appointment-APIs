import { IsOptional, IsString } from 'class-validator';

export class FilterDoctorDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  specialization?: string;
}
