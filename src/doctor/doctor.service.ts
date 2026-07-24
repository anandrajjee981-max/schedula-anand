// src/doctor/doctor.service.ts
import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DoctorProfile } from './entity/doctor.entity';
import { CreateDoctorProfileDto } from './dto/doctor.dto';

@Injectable()
export class DoctorService {
  constructor(
    @InjectRepository(DoctorProfile)
    private readonly doctorRepo: Repository<DoctorProfile>,
  ) {}

  // Create Profile (Duplicate check edge case handled)
  async createProfile(userId: string, dto: CreateDoctorProfileDto) {
    const existingProfile = await this.doctorRepo.findOne({ where: { userId } });
    
    if (existingProfile) {
      throw new ConflictException('Doctor profile already exists for this account');
    }

    const newProfile = this.doctorRepo.create({
      ...dto,
      userId,
    });

    return await this.doctorRepo.save(newProfile);
  }

  // Get Profile
  async getProfile(userId: string) {
    const profile = await this.doctorRepo.findOne({ where: { userId } });
    if (!profile) {
      throw new NotFoundException('Doctor profile not found');
    }
    return profile;
  }

  // Update Profile
  async updateProfile(userId: string, dto: Partial<CreateDoctorProfileDto>) {
    const profile = await this.getProfile(userId);
    Object.assign(profile, dto);
    return await this.doctorRepo.save(profile);
  }
  async findAllDoctors(): Promise<DoctorProfile[]> {
    return this.doctorRepo.find({
  relations: {
      user: true, 
    },
      select: {
        id: true,
        fullName: true,
        specialization: true,
        experienceYears: true,
        qualification: true,
        consultationFee: true,
        availability: true,
        bio: true,
        createdAt: true,
      },
    });
  }
}