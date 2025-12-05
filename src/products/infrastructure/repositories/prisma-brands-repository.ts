import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/@shared/prisma/prisma.service';
import { BrandsRepository } from 'src/products/application/repositories/brands-repository';
import { Brand } from 'src/products/domain/entities/brand';
import { PrismaBrandMapper } from '../mappers/prisma-brand-mapper';

@Injectable()
export class PrismaBrandsRepository implements BrandsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(brand: Brand): Promise<void> {
    const prismaBrand = PrismaBrandMapper.toPrisma(brand);

    await this.prisma.brands.create({ data: prismaBrand });
  }
}
