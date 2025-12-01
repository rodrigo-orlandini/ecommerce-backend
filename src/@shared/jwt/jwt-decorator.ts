import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { TokenPayload } from 'src/authentication/application/services/token-service';

export const UserFromJwt = createParamDecorator(
  (key: string | undefined, ctx: ExecutionContext) => {
    const request: Express.Request = ctx.switchToHttp().getRequest();

    if (key && request.user) {
      return request.user[key as keyof TokenPayload];
    }

    return request.user;
  },
);
