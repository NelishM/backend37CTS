import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { MyFeatureModule } from './my-feature/my-feature.module.js';
import { SecondFeatureModule } from './second-feature/second-feature.module.js';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [ MyFeatureModule, SecondFeatureModule, UsersModule ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
