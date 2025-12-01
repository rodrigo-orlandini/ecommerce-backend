import { LoginAdminUseCase } from 'src/authentication/application/use-cases/login-admin-use-case';
import { StubUsersRepository } from '../repositories/stub-users-repository';
import { StubTokenService } from '../services/stub-token-service';

export const loginAdminUseCaseFactory = () => {
  const usersRepository = new StubUsersRepository();
  const tokenService = new StubTokenService();

  const useCase = new LoginAdminUseCase(usersRepository, tokenService);

  return {
    useCase,
    dependencies: {
      usersRepository,
      tokenService,
    },
  };
};
