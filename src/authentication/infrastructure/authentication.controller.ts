import {
  Body,
  Controller,
  HttpCode,
  InternalServerErrorException,
  Post,
  BadRequestException,
} from '@nestjs/common';
import { AuthenticationService } from './authentication.service';
import { LoginAdminRequestDto } from './dto/login-admin-dto';
import { Email } from '../domain/value-objects/email';
import { WrongCredentialsError } from '../application/error/wrong-credentials-error';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { loginAdminDocs } from './dto/login-admin-dto';

@ApiTags('authentication')
@Controller('auth')
export class AuthenticationController {
  constructor(private readonly authenticationService: AuthenticationService) {}

  @HttpCode(200)
  @Post('admin/login')
  @ApiOperation({
    summary: 'Login de administrador',
    operationId: 'loginAdmin',
  })
  @ApiBody(loginAdminDocs.request)
  @ApiResponse(loginAdminDocs.response[200])
  @ApiResponse(loginAdminDocs.response[400])
  @ApiResponse(loginAdminDocs.response[500])
  async loginAdmin(@Body() body: LoginAdminRequestDto) {
    const response = await this.authenticationService.loginAdmin({
      email: Email.create(body.email),
      password: body.password,
    });

    if (!response.success) {
      const error = response.error;

      if (error instanceof WrongCredentialsError) {
        throw new BadRequestException('Credenciais inválidas');
      }

      console.error('[LoginAdmin] Error:', error);
      throw new InternalServerErrorException('Erro ao fazer login');
    }

    return { token: response.data.token };
  }
}
