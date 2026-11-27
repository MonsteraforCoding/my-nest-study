import { Controller, Delete, Get, Param, Patch, Post, UseInterceptors } from '@nestjs/common';
import { FoodspotService } from './foodspot.service.js';
import { z } from 'zod';
import { FoodspotLoggingInterceptor } from './foodspot-logging.interceptor.js';

@Controller('spots')
@UseInterceptors(FoodspotLoggingInterceptor) // 여기에 인터셉터 사용을 선언하면 아래 모든 API에 적용됩니다.
export class FoodspotController {
  constructor(private readonly foodspotService: FoodspotService) {}

  @Get()
  getAllSpots(): string {
    return this.foodspotService.getAllSpots();
  }

  @Post()
  createSpot(): string {
    return this.foodspotService.createSpot();
  }

  @Patch(':id')
  markFeed(
    @Param('id', { schema: z.coerce.number().int().positive() }) id: number,
  ): string {
    return this.foodspotService.markFeed(id);
  }

  @Delete(':id')
  deleteSpot(
    @Param('id', { schema: z.coerce.number().int().positive() }) id: number,
  ): string {
    return this.foodspotService.deleteSpot(id);
  }

  @Get(':id')
  getSpot(
    @Param('id', { schema: z.coerce.number().int().positive() }) id: number,
  ): string {
    return this.foodspotService.getSpot(id);
  }
}
