import { Injectable } from '@nestjs/common';
import {
  CreateBrandUseCase,
  CreateBrandUseCaseInput,
} from '../application/use-cases/create-brand-use-case';
import { PrismaUsersRepository } from 'src/authentication/infrastructure/repositories/prisma-users-repository';
import { PrismaBrandsRepository } from './repositories/prisma-brands-repository';

@Injectable()
export class BrandsService {
  constructor(
    private readonly brandsRepository: PrismaBrandsRepository,
    private readonly usersRepository: PrismaUsersRepository,
  ) {}

  async createBrand(input: CreateBrandUseCaseInput) {
    const useCase = new CreateBrandUseCase(
      this.brandsRepository,
      this.usersRepository,
    );

    return await useCase.execute(input);
  }
}
