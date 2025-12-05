import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginAdminRequestDto {
  @ApiProperty({
    description: 'Email do administrador',
    example: 'admin@example.com',
    type: String,
    required: true,
    format: 'email',
  })
  @IsEmail({}, { message: 'Email inválido' })
  @IsNotEmpty({ message: 'O campo "email" é obrigatório' })
  email!: string;

  @ApiProperty({
    description: 'Senha do administrador',
    example: 'senha123',
    type: String,
    required: true,
    format: 'password',
  })
  @IsString({ message: 'A senha está inválida' })
  @IsNotEmpty({ message: 'O campo "senha" é obrigatório' })
  password!: string;
}

export class LoginAdminResponseDto {
  @ApiProperty({
    description: 'Token JWT para autenticação',
    example:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEyMzQ1NiIsInJvbGUiOiJBRE1JTiIsImlhdCI6MTYxNjIzOTAyMn0.example_signature',
    type: String,
  })
  token!: string;
}

export const loginAdminDocs = {
  request: {
    type: LoginAdminRequestDto,
    examples: {
      data: {
        value: {
          email: 'admin@example.com',
          password: 'senha123',
        },
      },
    },
  },
  response: {
    200: {
      status: 200,
      description: 'Login realizado com sucesso',
      type: LoginAdminResponseDto,
    },
    400: {
      status: 400,
      description: 'Credenciais inválidas',
    },
    500: {
      status: 500,
      description: 'Erro interno do sistema',
    },
  },
};
