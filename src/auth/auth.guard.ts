// AI로 작성한 커스텀 가드입니다.
// GET /auth/profile 호출에 사용되며 토큰 발급 로직은 없기 때문에 실제로 통과하지는 않습니다.

import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);

    // 1. 헤더에 토큰이 없으면 401 에러
    if (!token) {
      throw new UnauthorizedException('토큰이 없습니다.');
    }

    try {
      // 2. 토큰 검증 (비밀키는 JwtModule 설정과 동일하게 맞춤)
      const payload = await this.jwtService.verifyAsync(token, {
        secret: process.env.JWT_SECRET,
      });

      // 3. 검증된 유저 정보를 request 객체에 저장 (컨트롤러에서 꺼내 쓰기 위함)
      request['user'] = payload;
    } catch {
      throw new UnauthorizedException('유효하지 않은 토큰입니다.');
    }

    return true; // 통과!
  }

  // Authorization: Bearer <token> 에서 토큰만 추출
  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
