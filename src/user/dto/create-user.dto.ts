import { IsString, IsEmail, IsStrongPassword, IsNumber } from "class-validator";

export class CreateUserDto {

    @IsNumber()
    id: number;

    @IsString()
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    @IsStrongPassword()
    password: string;

}