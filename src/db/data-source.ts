import { DataSource } from 'typeorm';
import { User } from '../auth/entity/auth.entity';
import { DoctorProfile } from '../doctor/entity/doctor.entity';
import { PatientProfile } from '../patient/entity/patient.entity';
import * as dotenv from 'dotenv';

dotenv.config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST,
  port: parseInt(process.env.DATABASE_PORT || '5432', 10),
  username: process.env.DATABASE_USERNAME,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  synchronize: false,
  entities: [User, DoctorProfile, PatientProfile],
  migrations: [__dirname + '/migrations/*.ts'],
  logging: true,
});
