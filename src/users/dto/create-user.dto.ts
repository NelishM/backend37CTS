import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty({ message: 'You need to input name' })
  @IsString()
  name: string;

  @IsNotEmpty({ message: 'You need to input email' })
  @IsEmail()
  email: string;
}
