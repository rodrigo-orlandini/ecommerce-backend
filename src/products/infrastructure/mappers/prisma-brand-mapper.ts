import { Prisma } from 'prisma/generated/client';
import { Brand } from 'src/products/domain/entities/brand';

export class PrismaBrandMapper {
  static toPrisma(brand: Brand): Prisma.BrandsModel {
    return {
      id: brand.id.toString(),
      name: brand.name,
      slug: brand.slug.getValue(),
      description: brand.description ?? null,
      createdAt: brand.createdAt,
    };
  }
}
