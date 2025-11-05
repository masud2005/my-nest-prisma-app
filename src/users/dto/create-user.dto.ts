import { Role, UserStatus } from "@prisma/client";
import { IsEmail, IsEnum, IsOptional, IsString } from "class-validator";


export class CreateUserDto {
    @IsString()
    name: string

    @IsEmail()
    email: string

    @IsOptional()
    @IsString()
    password?: string

    @IsOptional()
    @IsEnum(Role)
    role?: Role = Role.USER

    @IsString()
    phone: string

    @IsOptional()
    @IsString()
    picture?: string

    @IsOptional()
    @IsEnum(UserStatus)
    status?: UserStatus = UserStatus.ACTIVE

    @IsOptional()
    isVerified?: boolean = false
}
