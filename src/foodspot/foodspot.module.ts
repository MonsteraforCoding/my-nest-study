import { Module } from "@nestjs/common";
import { FoodspotController } from "./foodspot.controller.js";
import { FoodspotService } from "./foodspot.service.js";

@Module({
    imports: [],
    controllers: [FoodspotController],
    providers: [FoodspotService]
})
export class FoodspotModule {}