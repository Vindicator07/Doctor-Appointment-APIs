import { Controller, Get, Query } from '@nestjs/common';
import { DoctorsService } from './doctors.service';
import { FilterDoctorDto } from './dto/filter-doctor.dto';
import { PaginationDto } from '../common/pagination.dto';

@Controller('doctors')
export class DoctorsController {
  constructor(private readonly doctorsService: DoctorsService) {}

  @Get()
  findAll(
    @Query() filterDto: FilterDoctorDto,
    @Query() paginationDto: PaginationDto,
  ) {
    return this.doctorsService.findAll(filterDto, paginationDto);
  }
}
