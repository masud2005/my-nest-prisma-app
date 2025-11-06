import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString } from "class-validator";

export class LoginDto {
  @ApiProperty({
    example: "masud@gmail.com",
    description: "Email address of the user, must be valid",
  })
  @IsEmail({}, { message: "Email must be a valid email address" })
  email: string;

  @ApiProperty({
    example: "12345",
    description: "Password for the user account",
  })
  @IsString({ message: "Password must be a string" })
  password: string;
}
