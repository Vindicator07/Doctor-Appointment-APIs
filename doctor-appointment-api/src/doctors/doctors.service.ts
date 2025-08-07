import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Doctor } from './entities/doctor.entity';
import { Repository } from 'typeorm';
import { FilterDoctorDto } from './dto/filter-doctor.dto';
import { PaginationDto } from '../common/pagination.dto';

@Injectable()
export class DoctorsService {
  constructor(
    @InjectRepository(Doctor)
    private readonly doctorRepository: Repository<Doctor>,
  ) {}

  async findAll(filterDto: FilterDoctorDto, paginationDto: PaginationDto) {
    const { name, specialization } = filterDto;
    const { page = 1, limit = 10 } = paginationDto;
    const skip = (page - 1) * limit;

    const query = this.doctorRepository.createQueryBuilder('doctor');

    if (name) {
      query.andWhere('doctor.name ILIKE :name', { name: `%${name}%` });
    }

    if (specialization) {
      query.andWhere('doctor.specialization ILIKE :specialization', {
        specialization: `%${specialization}%`,
      });
    }

    query.skip(skip).take(limit);

    const [doctors, total] = await query.getManyAndCount();

    return {
      data: doctors,
      total,
      page,
      limit,
    };
  }
}
