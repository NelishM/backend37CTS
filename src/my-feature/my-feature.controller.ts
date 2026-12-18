import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { MyFeatureSerive } from "./my-feature.service.js";
import { CreateUserDto } from "./dto/create-user.dto.js";
import { UpdateUserDto } from "./dto/update-user.dto.js";

@Controller('my-feature')
export class MyFeatureController{
    constructor(private readonly myFeatureService: MyFeatureSerive){}

    @Get("/show") //localhost<PORT>/my-feature/show
    getSomething(){
        return "Hello from my feature"
    }

    @Get("/") //localhost<PORT>/my-feature/
    getAllUser(){
        return this.myFeatureService.getUser();
    }

    @Post("/")//localhost<PORT>/my-feature/
    createUser(
        @Body() userData: CreateUserDto, // client body
    ){
        return this.myFeatureService.createUser(userData);
    }

    @Get(":id")
    getUserById(@Param("id", ParseIntPipe) id: number){
        return this.myFeatureService.getUserById(id);
    }

    @Put(":id")
    updateUser(
        @Param("id", ParseIntPipe) id: number,
        @Body() userData: UpdateUserDto,
    ){
        return this.myFeatureService.updateUser(id, userData);
    }

    @Delete(":id")
    deleteUser(@Param("id", ParseIntPipe) id: number){
        return this.myFeatureService.deleteUser(id);
    }
}