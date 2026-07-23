import { Body, Controller, Post, Get, Patch, UseGuards } from '@nestjs/common';
import { CurrentUser } from 'src/auth/decorator/user-decorator';
import type { CurrentUserPayload } from 'src/auth/types/auth.type';
import { CreateDoctorProfileDto, UpdateDoctorProfileDto } from './dto/doctor.dto';
import { DoctorService } from './doctor.service';
import { CookieRoleGuard } from 'src/auth/guards/jwt-auth/role.guard';
import { Role } from 'src/auth/types/role.type';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth/jwt-auth.guard';

@Controller('doctor')
@UseGuards(JwtAuthGuard, CookieRoleGuard)
@Role('doctor')
export class DoctorController {
  constructor(private readonly doctorService: DoctorService) {}

  // 1. Create Profile
  @Post('profile')
  async createProfile(
    @CurrentUser() user: CurrentUserPayload,
    @Body() profileDto: CreateDoctorProfileDto,
  ) {
    return this.doctorService.createProfile(user.id, profileDto);
  }

  // 2. Get Profile (Private for logged-in doctor)
  @Get('profile')
  async getProfile(@CurrentUser() user: CurrentUserPayload) {
    return this.doctorService.getProfile(user.id);
  }

  // 3. Get All Doctors List
  @Get('all')
  async findAllDoctors() {
    return this.doctorService.findAllDoctors(); // 👈 Controller method service ko call kar raha hai
  }

  // 4. Update Profile
  @Patch('profile')
  async updateProfile(
    @CurrentUser() user: CurrentUserPayload,
    @Body() profileDto: UpdateDoctorProfileDto,
  ) {
    return this.doctorService.updateProfile(user.id, profileDto);
  }
}