import assert from 'node:assert';
import { describe, it } from 'node:test';
import { Id } from 'src/@core/id';
import { NotAllowedError } from 'src/@shared/error/not-allowed-error';
import { NotFoundError } from 'src/@shared/error/not-found-error';
import { createBrandUseCaseFactory } from 'test/unit/factories/create-brand-use-case-factory';
import { createAdmin } from 'test/unit/helpers/unit-create-admin';
import { createCustomer } from 'test/unit/helpers/unit-create-customer';

describe('CreateBrandUseCase', () => {
  it('should create a new brand', async () => {
    const { useCase, dependencies } = createBrandUseCaseFactory();

    const admin = await createAdmin(dependencies.usersRepository);

    const input = {
      userId: admin.id,
      name: 'Brand Name',
      description: 'Brand Description',
    };
    const output = await useCase.execute(input);

    assert.equal(output.success, true);
    if (output.success) {
      const createdBrands = dependencies.brandRepository.brands;

      assert.equal(createdBrands.length, 1);
      assert.equal(createdBrands[0].name, 'Brand Name');
      assert.equal(createdBrands[0].slug.getValue(), 'brand-name');
      assert.equal(createdBrands[0].description, 'Brand Description');
    }
  });

  it('should not create a brand with an invalid user', async () => {
    const { useCase } = createBrandUseCaseFactory();

    const input = {
      userId: new Id('invalid-user-id'),
      name: 'Brand Name',
      description: 'Brand Description',
    };
    const output = await useCase.execute(input);

    assert.equal(output.success, false);
    if (!output.success) {
      assert.deepEqual(output.error, new NotFoundError('Usuário'));
    }
  });

  it('should not create a brand with a non-admin user', async () => {
    const { useCase, dependencies } = createBrandUseCaseFactory();

    const customer = await createCustomer(dependencies.usersRepository);

    const input = {
      userId: customer.id,
      name: 'Brand Name',
      description: 'Brand Description',
    };
    const output = await useCase.execute(input);

    assert.equal(output.success, false);
    if (!output.success) {
      assert.deepEqual(output.error, new NotAllowedError());
    }
  });
});
