import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PatientProfile } from './entity/patient.entity';
import { CreatePatientProfileDto } from './dto/patient.dto';

@Injectable()
export class PatientService {
  constructor(
    @InjectRepository(PatientProfile)
    private readonly patientRepo: Repository<PatientProfile>,
  ) {}

  async createProfile(userId: string, dto: CreatePatientProfileDto) {
    const existingProfile = await this.patientRepo.findOne({ where: { userId } });
    if (existingProfile) {
      throw new ConflictException('Patient profile already exists for this account');
    }

    const newProfile = this.patientRepo.create({
      ...dto,
      userId,
    });

    return await this.patientRepo.save(newProfile);
  }

  async getProfile(userId: string) {
    const profile = await this.patientRepo.findOne({ where: { userId } });
    if (!profile) {
      throw new NotFoundException('Patient profile not found');
    }
    return profile;
  }

  async updateProfile(userId: string, dto: Partial<CreatePatientProfileDto>) {
    const profile = await this.getProfile(userId);
    Object.assign(profile, dto);
    return await this.patientRepo.save(profile);
  }
}
