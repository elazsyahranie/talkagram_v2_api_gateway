import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
// import { ValidationService } from 'src/common/validation.service';
import { JwtModule } from '@nestjs/jwt';
import * as dotenv from 'dotenv';
import { AuthModule } from 'src/auth/auth.module';
dotenv.config();
import { ClientsModule, Transport } from '@nestjs/microservices';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [
    JwtModule.register({
      global: true,
      secret: process.env.TOKEN_SECRET_KEY,
      // signOptions: { expiresIn: '60s' },
      signOptions: {},
    }),
    AuthModule,
    HttpModule,
    ClientsModule.register([
      {
        name: 'USERS_SERVICE',
        transport: Transport.TCP,
        options: {
          host: process.env.USERS_SERVICE_HOST || 'localhost',
          port: process.env.USERS_SERVICE_PORT
            ? parseInt(process.env.USERS_SERVICE_PORT, 10)
            : 3001,
        },
      },
      {
        name: 'MEDIA_SERVICE',
        transport: Transport.TCP,
        options: {
          host: process.env.MEDIA_SERVICE_HOST || 'localhost',
          port: process.env.MEDIA_SERVICE_PORT
            ? parseInt(process.env.MEDIA_SERVICE_PORT, 10)
            : 3003,
        },
      },
      {
        name: 'CHATS_SERVICE',
        transport: Transport.TCP,
        options: {
          host: process.env.CHATS_SERVICE_HOST || 'localhost',
          port: process.env.CHATS_SERVICE_PORT
            ? parseInt(process.env.CHATS_SERVICE_PORT, 10)
            : 3002,
        },
      },
    ]),
  ],
  controllers: [UsersController],
  providers: [],
})
export class UsersModule {}
