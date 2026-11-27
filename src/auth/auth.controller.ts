import { Body, Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { AuthService } from "./auth.service.js";
import { type AuthCredentialsDto, authCredentialsSchema } from "./dto/auth-credential.dto.js";
import { AuthGuard } from "./auth.guard.js";

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('signup')
    signUp(@Body({ schema: authCredentialsSchema }) authCredentialsDto: AuthCredentialsDto) {
        return this.authService.signUp(authCredentialsDto);
    }

    @Post('signin')
    signIn(@Body({ schema: authCredentialsSchema}) authCredentialsDto: AuthCredentialsDto) {
        return this.authService.signIn(authCredentialsDto);
    }

    @Get('profile') // 이 엔드포인트는 AuthGuard가 막고 있습니다.
    @UseGuards(AuthGuard) // @UseGuards는 @Get보다 앞에 오거나 뒤에 와도 똑같이 동작합니다.
    getProfile(@Req() req: any) {
        // AuthGuard에서 넣어둔 request['user'] 값을 그대로 반환
        return req.user;
    }
}

// 아래 세 줄의 명령어를 터미널에 붙여넣으면 '회원가입 성공' 응답이 온다.
// curl -X POST http://localhost:3000/auth/signup \
//   -H "Content-Type: application/json" \
//   -d '{"username": "testuser", "password": "password123"}'
