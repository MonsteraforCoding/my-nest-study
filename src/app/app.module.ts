import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { FoodspotModule } from '@/foodspot/foodspot.module.js';
import { AuthModule } from '@/auth/auth.module.js';

@Module({   // 모듈은 기능 단위로 조립된 요소들인데, 아래에 기재된 4개의 필드로 어떤 요소들을 조립할지 정해줍니다.
  imports: [AuthModule, FoodspotModule], // 다른 모듈의 프로바이더를 사용해야 할 때 가져오는 연결(중요: 반드시 "모듈 단위"로 가져옵니다.)
  controllers: [AppController], // 요청을 받아들이는 진입점인 컨트롤러를 연결(여러 개 가능)
  providers: [AppService], // 서비스, 리포지토리, 가드, 인터셉터, 파이프 등 컨트롤러 외의 요소를 연결
  // exports: [], 다른 모듈이 이 모듈을 imports할 경우, 그 모듈이 사용할 수 있는 프로바이더를 여기에 연결(imports한 모듈을 통째로 내보내기도 가능!)
})
export class AppModule {} // 앱 모듈은 각각의 기능을 가진 다른 모듈을 연결해주는 루트 모듈
