import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from 'src/auth/entity/auth.entity';

@Entity('doctor_profiles')
export class DoctorProfile {
  @PrimaryGeneratedColumn('uuid') 
  id: string;

  @Column()
  fullName: string;

  @Column()
  specialization: string; // Used for doctor search filtering

  @Column({ type: 'int' })
  experienceYears: number;

  @Column()
  qualification: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  consultationFee: number;

  @Column({ type: 'jsonb', nullable: true })
  availability: Record<string, any>; // e.g., { days: ['Mon', 'Wed'], slots: ['10:00-12:00'] }

  @Column({ type: 'text', nullable: true })
  bio: string;

  @Column({ type: 'uuid', unique: true })
  userId: string;

  @OneToOne(() => User, (user) => user.doctorProfile, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}