import { ApiProperty } from "@nestjs/swagger";
import { Role, UserStatus } from "@prisma/client";
import { IsEmail, IsEnum, IsOptional, IsString, IsBoolean } from "class-validator";

export class CreateUserDto {
    @ApiProperty({
        example: "Md. Masud Rana",
        description: "Full name of the user",
    })
    @IsString()
    name: string;

    @ApiProperty({
        example: "masud@gmail.com",
        description: "Valid email address of the user",
    })
    @IsEmail()
    email: string;

    @ApiProperty({
        example: "123456",
        description: "User password (optional)",
        required: false,
    })
    @IsOptional()
    @IsString()
    password?: string;

    @ApiProperty({
        example: Role.USER,
        description: "User role (SUPER_ADMIN, ADMIN, USER)",
        enum: Role,
        default: Role.USER,
        required: false,
    })
    @IsOptional()
    @IsEnum(Role)
    role?: Role = Role.USER;

    @ApiProperty({
        example: "+8801700000000",
        description: "User phone number",
    })
    @IsString()
    phone: string;

    @ApiProperty({
        example: "https://example.com/profile.jpg",
        description: "Profile picture URL (optional)",
        required: false,
    })
    @IsOptional()
    @IsString()
    picture?: string;

    @ApiProperty({
        example: UserStatus.ACTIVE,
        description: "User status (ACTIVE, INACTIVE, BLOCK)",
        enum: UserStatus,
        default: UserStatus.ACTIVE,
        required: false,
    })
    @IsOptional()
    @IsEnum(UserStatus)
    status?: UserStatus = UserStatus.ACTIVE;

    @ApiProperty({
        example: false,
        description: "Whether user is verified or not",
        default: false,
        required: false,
    })
    @IsOptional()
    @IsBoolean()
    isVerified?: boolean = false;
}
