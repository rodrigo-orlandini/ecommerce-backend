import { StubUsersRepository } from '../repositories/stub-users-repository';
import { CreateBrandUseCase } from 'src/products/application/use-cases/create-brand-use-case';
import { StubBrandsRepository } from '../repositories/stub-brands-repository';

export const createBrandUseCaseFactory = () => {
  const usersRepository = new StubUsersRepository();
  const brandRepository = new StubBrandsRepository();

  const useCase = new CreateBrandUseCase(brandRepository, usersRepository);

  return {
    useCase,
    dependencies: {
      usersRepository,
      brandRepository,
    },
  };
};
