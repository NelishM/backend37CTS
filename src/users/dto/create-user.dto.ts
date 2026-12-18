import{
    IsString,
    IsEmail,
    IsNotEmpty,
    isNotEmpty,
} from 'class-validator'

export class CreateUserDto {
    @IsNotEmpty({message:"Name Hala"})
    @IsString()
    name: string;

    @IsEmail()
    email:string;
}
