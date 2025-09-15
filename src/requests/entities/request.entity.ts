import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import {RequestStatus} from '../enums/request-status.enum'

@Entity('requests')
export class Request {
  @PrimaryGeneratedColumn()
  id: number;

  // Usuario que creó la solicitud
  @ManyToOne(() => User, (user) => user.id, { eager: true })
  @JoinColumn({ name: 'created_by' })
  createdBy: User;

  // Fecha en la que se creó
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column()
  description: string;

  @Column({
    type: 'enum',
    enum: RequestStatus
  })
  status: RequestStatus;

  // Usuario que resolvió la solicitud
  @ManyToOne(() => User, (user) => user.id, { eager: true, nullable: true })
  @JoinColumn({ name: 'assigned_to' })
  assignedTo: User;

}

