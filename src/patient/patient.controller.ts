import { Body, Controller, Post, Get, Patch, UseGuards } from '@nestjs/common';
import { CurrentUser } from 'src/auth/decorator/user-decorator';
import type { CurrentUserPayload } from 'src/auth/types/auth.type';
import { CreatePatientProfileDto } from './dto/patient.dto';
import { PatientService } from './patient.service';
import { DoctorService } from 'src/doctor/doctor.service'; // 👈 DoctorService Import
import { CookieRoleGuard } from 'src/auth/guards/jwt-auth/role.guard';
import { Role } from 'src/auth/types/role.type';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth/jwt-auth.guard';

@Controller('patient')
@UseGuards(JwtAuthGuard, CookieRoleGuard)
@Role('patient')
export class PatientController {
  constructor(
    private readonly patientService: PatientService,
    private readonly doctorService: DoctorService, // 👈 DoctorService Inject
  ) {}

  @Post('profile')
  async createProfile(
    @CurrentUser() user: CurrentUserPayload,
    @Body() profileDto: CreatePatientProfileDto,
  ) {
    return this.patientService.createProfile(user.id, profileDto);
  }

  @Get('profile')
  async getProfile(@CurrentUser() user: CurrentUserPayload) {
    return this.patientService.getProfile(user.id);
  }

  @Patch('profile')
  async updateProfile(
    @CurrentUser() user: CurrentUserPayload,
    @Body() profileDto: Partial<CreatePatientProfileDto>,
  ) {
    return this.patientService.updateProfile(user.id, profileDto);
  }

  // 👈 4. Patient filters/searches all available doctors
  @Get('doctors')
  async getAllDoctors() {
    return this.doctorService.findAllDoctors();
  }
}