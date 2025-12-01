import { Injectable } from '@nestjs/common';
import {
  LoginAdminUseCase,
  LoginAdminUseCaseInput,
} from '../application/use-cases/login-admin-use-case';
import { PrismaUsersRepository } from './repositories/prisma-users-repository';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthenticationService {
  constructor(
    private readonly usersRepository: PrismaUsersRepository,
    private readonly jwtService: JwtService,
  ) {}

  async loginAdmin(input: LoginAdminUseCaseInput) {
    const useCase = new LoginAdminUseCase(
      this.usersRepository,
      this.jwtService,
    );

    return await useCase.execute(input);
  }
}
