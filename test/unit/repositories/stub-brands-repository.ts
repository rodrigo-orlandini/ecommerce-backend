import { BrandsRepository } from 'src/products/application/repositories/brands-repository';
import { Brand } from 'src/products/domain/entities/brand';

export class StubBrandsRepository implements BrandsRepository {
  public brands: Brand[] = [];

  async create(brand: Brand): Promise<void> {
    this.brands.push(brand);

    return Promise.resolve();
  }
}
