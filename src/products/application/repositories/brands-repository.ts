import { Brand } from 'src/products/domain/entities/brand';

export interface BrandsRepository {
  create(brand: Brand): Promise<void>;
}
