import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { RequestAction } from '../enums/request-action.enum';
import { Request } from '../../requests/entities/request.entity'

@Entity('requests_history')
export class RequestHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'enum',
    enum: RequestAction,
  })
  action: RequestAction;

  // Usuario que realizó la acción
  @ManyToOne(() => User, { eager: true })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Request, { eager: true })
  @JoinColumn({ name: 'request_id' })
  request: Request;

  // Fecha en la que se realizó la acción
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  // Respuesta o comentario de esa acción
  @Column({ type: 'text', nullable: true })
  response: string;
}