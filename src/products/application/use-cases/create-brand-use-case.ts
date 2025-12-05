import { UseCase } from 'src/@core/use-case';
import { Id } from 'src/@core/id';
import { Either, failure, success } from 'src/@core/either';
import { BrandsRepository } from '../repositories/brands-repository';
import { UsersRepository } from 'src/authentication/application/repositories/users-repository';
import { NotFoundError } from 'src/@shared/error/not-found-error';
import { UserRole } from 'src/authentication/domain/entities/user';
import { NotAllowedError } from 'src/@shared/error/not-allowed-error';
import { Brand } from 'src/products/domain/entities/brand';
import { Slug } from 'src/products/domain/value-objects/slug';

export interface CreateBrandUseCaseInput {
  userId: Id;
  name: string;
  description?: string;
}

export interface CreateBrandUseCaseOutput {}

export class CreateBrandUseCase implements UseCase<
  CreateBrandUseCaseInput,
  CreateBrandUseCaseOutput
> {
  constructor(
    private readonly brandRepository: BrandsRepository,
    private readonly usersRepository: UsersRepository,
  ) {}

  async execute(
    input: CreateBrandUseCaseInput,
  ): Promise<Either<CreateBrandUseCaseOutput>> {
    const user = await this.usersRepository.findById(input.userId);

    if (!user) {
      return failure(new NotFoundError('Usuário'));
    }

    if (user.role !== UserRole.ADMIN) {
      return failure(new NotAllowedError());
    }

    const brandSlug = Slug.create(input.name);

    const brand = new Brand({
      name: input.name,
      slug: brandSlug,
      description: input.description,
      createdAt: new Date(),
    });

    await this.brandRepository.create(brand);

    return success({});
  }
}
