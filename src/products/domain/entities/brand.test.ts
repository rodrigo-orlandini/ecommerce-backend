import assert from 'node:assert';
import { describe, it } from 'node:test';
import { Brand } from './brand';
import { Slug } from '../value-objects/slug';
import { InvalidEntityCreationError } from 'src/@shared/error/invalid-entity-creation-error';

describe('Brand', () => {
  it('should create a new brand', () => {
    const slug = Slug.create('brand-name');

    const brand = new Brand({
      name: 'Brand Name',
      description: 'Brand Description',
      createdAt: new Date(),
      slug,
    });

    assert.equal(brand.name, 'Brand Name');
    assert.equal(brand.slug.getValue(), 'brand-name');
    assert.equal(brand.description, 'Brand Description');
  });

  it('should throw an error if the brand is invalid', () => {
    const slug = Slug.create('brand-name');

    assert.throws(
      () =>
        new Brand({
          name: '',
          createdAt: new Date(),
          slug,
        }),
      InvalidEntityCreationError,
    );
  });
});
