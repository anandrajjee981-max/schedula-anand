import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PatientProfile } from './entity/patient.entity';
import { PatientController } from './patient.controller';
import { PatientService } from './patient.service';
import { DoctorModule } from 'src/doctor/doctor.module'; // 👈 Import DoctorModule

@Module({
  imports: [
    TypeOrmModule.forFeature([PatientProfile]),
    DoctorModule, // 👈 DoctorModule ko yahan add karein
  ],
  controllers: [PatientController],
  providers: [PatientService],
  exports: [PatientService, TypeOrmModule],
})
export class PatientModule {}