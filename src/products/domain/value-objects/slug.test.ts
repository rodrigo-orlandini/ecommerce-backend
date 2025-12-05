import assert from 'node:assert';
import { describe, it } from 'node:test';
import { Slug } from './slug';
import { InvalidValueObjectCreationError } from 'src/@shared/error/invalid-value-object-creation-error';

describe('Slug', () => {
  it('should create a new slug', () => {
    const slug = Slug.create('_Slug de_ExêMplÔ-para--testar-');

    assert.equal(slug.getValue(), 'slug-de-exemplo-para-testar');
  });

  it('should throw an error if the slug is invalid', () => {
    const invalidSlug = '';

    assert.throws(() => {
      Slug.create(invalidSlug);
    }, InvalidValueObjectCreationError);
  });
});
