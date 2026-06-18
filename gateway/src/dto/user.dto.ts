import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString } from "class-validator";

export class UserRegisterDto {
  @ApiProperty({ description: "Name of the user", example: "John Doe" })
  @IsString()
  name!: string;
  @ApiProperty({
    description: "Email of the user",
    example: "john.doe@example.com",
  })
  @IsString()
  @IsEmail()
  email!: string;
  @ApiProperty({ description: "Password of the user", example: "password123" })
  @IsString()
  password!: string;
}

export class UserLoginDto {
  @ApiProperty({
    description: "Email of the user",
    example: "john.doe@example.com",
  })
  @IsString()
  @IsEmail()
  email!: string;
  @ApiProperty({ description: "Password of the user", example: "password123" })
  @IsString()
  password!: string;
}
