import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
} from 'typeorm';
import { DoctorProfile } from 'src/doctor/entity/doctor.entity';
import { PatientProfile } from 'src/patient/entity/patient.entity'; // Agar patient entity ready hai

export enum UserRole {
  DOCTOR = 'doctor',
  PATIENT = 'patient',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  username: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.DOCTOR,
  })
  role: UserRole;

  // 1. Doctor Profile Reverse Relation
  @OneToOne(() => DoctorProfile, (doctor) => doctor.user)
  doctorProfile?: DoctorProfile;

  // 2. Patient Profile Reverse Relation
  @OneToOne(() => PatientProfile, (patient) => patient.user)
  patientProfile?: PatientProfile;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}