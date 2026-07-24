import { IsString, IsEmail, MinLength, IsEnum, IsOptional } from "class-validator";
import { UserRole } from "../entity/auth.entity";

export class CreateRegisterDto {
  @IsString()
  username!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(8)
  password!: string;

  @IsEnum(UserRole)
  @IsOptional()
  role?: UserRole;
}


