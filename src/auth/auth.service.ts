import { Injectable } from '@nestjs/common';
import { AuthCredentialsDto } from './dto/auth-credential.dto.js';

@Injectable()
export class AuthService {
  signUp(body: AuthCredentialsDto): string {
    return '회원가입 성공';
  }

  signIn(body: AuthCredentialsDto): string {
    return '로그인 성공';
  }
}