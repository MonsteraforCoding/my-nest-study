import { Injectable } from '@nestjs/common';

@Injectable() 
export class FoodspotService {
    getAllSpots(): string {
        return '모든 밥자리 정보를 불러왔습니다.';
    }

    createSpot(): string {
        return '밥자리를 만들었습니다.';
    }

    getSpot(id: number): string {
        return `${id}번 밥자리 정보를 불러왔습니다.`;
    }

    markFeed(id: number): string {
        return `${id}번 밥자리에 밥을 줬습니다.`;
    }

    deleteSpot(id: number): string {
        return `${id}번 밥자리를 없앴습니다.`;
    }
}