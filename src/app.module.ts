import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RolesModule } from './roles/roles.module';
import { RequestsModule } from './requests/requests.module';
import { RequestsHistoryModule } from './requests_history/requests_history.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',       // o la IP de tu servidor
      port: 3306,
      username: 'root',        // tu usuario MySQL
      password: '', // tu clave
      database: 'cifra_db',        // tu base de datos
      autoLoadEntities: true,  // carga automática de entidades
      synchronize: true,       // ⚠️ solo en desarrollo (crea tablas automáticamente)
    }),
    UsersModule,
    RolesModule,
    RequestsModule,
    RequestsHistoryModule,
    AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
