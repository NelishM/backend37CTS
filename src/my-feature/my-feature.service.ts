import { Injectable, NotFoundException } from "@nestjs/common";
import { UserData, UserDataType } from "./entity/user.entity.js";
import { CreateUserDto } from "./dto/create-user.dto.js";
import { UpdateUserDto } from "./dto/update-user.dto.js";

@Injectable()
export class MyFeatureSerive{
    getUser(){
        return UserData;
    }

    createUser(userData:CreateUserDto){
        const newUser:UserDataType = {
            id: Math.max(0, ...UserData.map((user) => user.id)) + 1,
            name : userData.name ?? "default name",
            email: userData.email?? "default email"
        };
        UserData.push(newUser);
        return newUser;
    }

    getUserById(id: number): UserDataType{
        const user = UserData.find((user) => user.id === id);
        if (!user) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }
        return user;
    }

    updateUser(id: number, userData: UpdateUserDto): UserDataType{
        const user = this.getUserById(id);
        if (userData.name !== undefined) {
            user.name = userData.name;
        }
        if (userData.email !== undefined) {
            user.email = userData.email;
        }
        return user;
    }

    deleteUser(id: number): string{
        return id === 123 ? "Deleted" : "Not Deleted";
    }
}
