import {
  Body,
  Controller,
  HttpCode,
  InternalServerErrorException,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthenticationService } from './authentication.service';
import { LoginAdminDto } from './dto/login-admin-dto';
import { Email } from '../domain/value-objects/email';
import { WrongCredentialsError } from '../application/error/wrong-credentials-error';

@Controller('auth')
export class AuthenticationController {
  constructor(private readonly authenticationService: AuthenticationService) {}

  @HttpCode(200)
  @Post('admin/login')
  async loginAdmin(@Body() body: LoginAdminDto) {
    const response = await this.authenticationService.loginAdmin({
      email: Email.create(body.email),
      password: body.password,
    });

    if (!response.success) {
      switch (response.error) {
        case new WrongCredentialsError():
          throw new UnauthorizedException('Credenciais inválidas');
        default:
          console.error('[LoginAdmin] Error:', response.error);
          throw new InternalServerErrorException('Erro ao fazer login');
      }
    }

    return { token: response.data.token };
  }
}
