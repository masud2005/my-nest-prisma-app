import { Injectable } from '@nestjs/common';
import { Role, User } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) { }

  // Create a user
  async createUser(data: CreateUserDto) {
    return this.prisma.user.create({ data });
  }

  // Get all users
  async getAllUsers() {
    return this.prisma.user.findMany();
  }

  // get single user
  async getSingleUser(id: number) {
    return this.prisma.user.findUnique({
      where: { id }
    });
  }

  // update user
  async updateUser(id: number, data: UpdateUserDto) {
    return this.prisma.user.update({
      where: { id },
      data
    })
  }

  // delete user
  async deleteUser(id: number) {
    return this.prisma.user.delete({
      where: { id }
    })
  }
}
