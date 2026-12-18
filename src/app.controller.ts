import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AppService } from './app.service.js';
import { get } from 'http';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  //http://localhost:3000/greet
  @Get('/greet')
  getGreet(){
    return "Hello from greeting"
  }
  // http://localhost:3000/greet/Nelish
  @Get('/greet/:name')
  getGreetWithName(@Param('name') name:string){
    return "Hello wassup  " + name
  }

  @Post('/create/new/:uuid')
  createSomething(
    @Param('uuid') anyId: string,
    @Body() body: {name : string; age: number}// how client sends data
  ){
    return{
      "id": anyId,
      "name": body.name,
      "age": body.age
    }
  }
}
