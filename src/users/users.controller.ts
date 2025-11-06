import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from '@prisma/client';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) { }

    @Post("register")
    createUser(@Body() body: CreateUserDto) {
        return this.usersService.createUser(body);
    }

    @Get()
    getAllUsers() {
        return this.usersService.getAllUsers();
    }

    @Get(":id")
    getSingleUser(@Param("id", ParseIntPipe) id: number) {
        return this.usersService.getSingleUser(id)
    }

    @Patch(":id")
    updateUser(@Param("id", ParseIntPipe) id: number, @Body() body: UpdateUserDto) {
        return this.usersService.updateUser(id, body);
    }

    @Delete(":id")
    deleteUser(@Param("id", ParseIntPipe) id: number) {
        return this.usersService.deleteUser(id);
    }
}
