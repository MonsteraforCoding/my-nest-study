import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module.js';
import { StandardSchemaValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule); // 루트 모듈에서 시작해 imports로 등록된 모든 모듈을 스캔하고, 의존성 그래프를 만들고 인스턴스를 생산하고, HTTP 어댑터(예. express)에 라우트를 등록하고 앱 객체를 반환 
  app.useGlobalPipes(new StandardSchemaValidationPipe());  //Controller에 스키마가 선언된 파라미터가 있으면 검증하도록 하는 내장 Pipe와 그 Pipe를 전역에서 사용하겠다는 선언
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
