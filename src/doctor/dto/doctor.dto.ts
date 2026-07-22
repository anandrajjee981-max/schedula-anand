import { IsString, IsNotEmpty, IsNumber, Min, IsObject, IsOptional } from 'class-validator';

export class CreateDoctorProfileDto {
  @IsString()
  @IsNotEmpty()
  fullName!: string;

  @IsString()
  @IsNotEmpty()
  specialization!: string;

  @IsNumber()
  @Min(0)
  experienceYears!: number; // Primitive 'number' use karein

  @IsString()
  @IsNotEmpty()
  qualification!: string;

  @IsNumber()
  @Min(0)
  consultationFee!: number; // Fixed type mismatch (Number match)

  @IsObject()
  @IsOptional()
  availability?: Record<string, any>;

  @IsString()
  @IsOptional()
  bio?: string;
}