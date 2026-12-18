import { Module } from "@nestjs/common";
import { MyFeatureController } from "./my-feature.controller.js";
import { MyFeatureSerive } from "./my-feature.service.js";

@Module(
    {
        controllers:[MyFeatureController],
        providers: [ MyFeatureSerive ]
    }
)export class MyFeatureModule {}