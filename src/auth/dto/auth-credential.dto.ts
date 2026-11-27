import { z } from 'zod';

export const authCredentialsSchema = z.object({
    username: z.string().min(4).max(20),
    password: z.string().min(4).max(20).regex(/^[a-zA-Z0-9]+$/, {
    message: 'password only accepts english and number',
  })
})

export type AuthCredentialsDto = z.infer<typeof authCredentialsSchema>

// dto는 일반 클래스 기반도 될 수 있고, 스키마 형태도 될 수 있다.
// 진입점 파일에서 StandardSchemaValidationPipe를 전역에 사용하였기 때문에 조드 스키마 형태로 작성하였다.
// 여기서 export한 스키마와 타입은 auth.controller.ts와 auth.service.ts에서 쓰인다.