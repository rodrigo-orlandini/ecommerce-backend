import { Module } from '@nestjs/common';
import { BrandsController } from './brands.controller';
import { BrandsService } from './brands.service';
import { PrismaUsersRepository } from 'src/authentication/infrastructure/repositories/prisma-users-repository';
import { PrismaBrandsRepository } from './repositories/prisma-brands-repository';

@Module({
  imports: [],
  controllers: [BrandsController],
  providers: [BrandsService, PrismaBrandsRepository, PrismaUsersRepository],
})
export class ProductsModule {}
