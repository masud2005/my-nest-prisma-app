import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from './prisma/prisma.service';
import { UsersService } from './users/users.service';
import { UsersController } from './users/users.controller';
import { PostsService } from './posts/posts.service';
import { PostsController } from './posts/posts.controller';

@Module({
  imports: [
    ConfigModule.forRoot()
  ],
  controllers: [AppController, UsersController, PostsController],
  providers: [AppService, PrismaService, UsersService, PostsService],
})
export class AppModule {}
