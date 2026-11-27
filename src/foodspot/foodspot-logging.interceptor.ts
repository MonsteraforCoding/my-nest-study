// AI로 작성한 커스텀 로거 인터셉터입니다.

import {
  Injectable,
  Logger,
  type CallHandler,
  type ExecutionContext,
  type NestInterceptor,
} from '@nestjs/common';
import type { Request } from 'express';
import { Observable, tap } from 'rxjs';

@Injectable()
export class FoodspotLoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('FoodspotLogger');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<Request>();
    const { method, url } = request;
    const now = Date.now();

    // 1. 요청이 들어왔을 때
    this.logger.log(`🐾 [요청] ${method} ${url}`);

    // 2. 컨트롤러 & 서비스 실행 후 응답이 나갈 때
    return next.handle().pipe(
      tap((responseMessage) => {
        const delay = Date.now() - now;
        this.logger.log(
          `🍚 [완료] ${method} ${url} (${delay}ms) -> 결과: "${responseMessage}"`,
        );
      }),
    );
  }
}
