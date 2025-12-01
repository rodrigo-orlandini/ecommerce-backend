import { UseCase } from 'src/@core/use-case';
import { Either, failure, success } from 'src/@core/either';
import { UsersRepository } from '../repositories/users-repository';
import { WrongCredentialsError } from '../error/wrong-credentials-error';
import { TokenService } from '../services/token-service';
import { UserRole } from 'src/authentication/domain/entities/user';
import { Email } from 'src/authentication/domain/value-objects/email';

export interface LoginAdminUseCaseInput {
  email: Email;
  password: string;
}

export interface LoginAdminUseCaseOutput {
  token: string;
}

export class LoginAdminUseCase implements UseCase<
  LoginAdminUseCaseInput,
  LoginAdminUseCaseOutput
> {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly tokenService: TokenService,
  ) {}

  async execute(
    input: LoginAdminUseCaseInput,
  ): Promise<Either<LoginAdminUseCaseOutput>> {
    const admin = await this.usersRepository.findAdminByEmail(input.email);

    if (!admin) {
      return failure(new WrongCredentialsError());
    }

    const isPasswordValid = await admin.isPasswordValid(input.password);

    if (!isPasswordValid) {
      return failure(new WrongCredentialsError());
    }

    const token = await this.tokenService.signAsync({
      id: admin.id,
      role: UserRole.ADMIN,
    });

    return success({ token });
  }
}
