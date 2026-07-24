import {
  IsString,
  IsNotEmpty,
  IsNumber,
  Min,
  IsOptional,
  IsArray,
  IsEnum,
  Matches,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export enum DaysOfWeek {
  MONDAY = 'Monday',
  TUESDAY = 'Tuesday',
  WEDNESDAY = 'Wednesday',
  THURSDAY = 'Thursday',
  FRIDAY = 'Friday',
  SATURDAY = 'Saturday',
  SUNDAY = 'Sunday',
}

// 1. Nested Availability DTO
export class AvailabilityDto {
  @IsArray()
  @IsEnum(DaysOfWeek, {
    each: true,
    message: 'Each day must be a valid day (e.g., Monday, Tuesday, etc.)',
  })
  days: DaysOfWeek[];

  @IsArray()
  @Matches(/^([01]\d|2[0-3]):[0-5]\d-([01]\d|2[0-3]):[0-5]\d$/, {
    each: true,
    message: 'Slot time must be in 24hr format HH:MM-HH:MM (e.g., "10:00-13:00")',
  })
  slots: string[];
}

// 2. Create Profile DTO
export class CreateDoctorProfileDto {
  @IsString()
  @IsNotEmpty()
  fullName!: string;

  @IsString()
  @IsNotEmpty()
  specialization!: string;

  @IsNumber()
  @Min(0)
  experienceYears!: number;

  @IsString()
  @IsNotEmpty()
  qualification!: string;

  @IsNumber()
  @Min(0)
  consultationFee!: number;

  @IsOptional()
  @ValidateNested()
  @Type(() => AvailabilityDto)
  availability?: AvailabilityDto;

  @IsString()
  @IsOptional()
  bio?: string;
}

// 3. Update Profile DTO (No external package required!)
export class UpdateDoctorProfileDto {
  @IsString()
  @IsOptional()
  fullName?: string;

  @IsString()
  @IsOptional()
  specialization?: string;

  @IsNumber()
  @Min(0)
  @IsOptional()
  experienceYears?: number;

  @IsString()
  @IsOptional()
  qualification?: string;

  @IsNumber()
  @Min(0)
  @IsOptional()
  consultationFee?: number;

  @IsOptional()
  @ValidateNested()
  @Type(() => AvailabilityDto)
  availability?: AvailabilityDto;

  @IsString()
  @IsOptional()
  bio?: string;
}