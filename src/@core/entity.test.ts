import assert from 'node:assert';
import { describe, it } from 'node:test';
import { Entity } from './entity';
import { Id } from './id';
import { ValidationResult } from 'src/@shared/types/validation-function';
import { InvalidEntityCreationError } from 'src/@shared/error/invalid-entity-creation-error';

class MockEntity extends Entity<{ name: string }> {
  constructor(props: { name: string }, id?: Id) {
    const validationResult = MockEntity.validate(props);

    if (!validationResult.success) {
      throw validationResult.error;
    }

    super(props, id);
  }

  protected static validate(props: { name: string }): ValidationResult {
    if (props.name !== 'test') {
      const error = new InvalidEntityCreationError('MockEntity');

      return { success: false, error };
    }

    return { success: true };
  }
}

describe('Entity', () => {
  it('should create a new entity only with props', () => {
    const entity = new MockEntity({ name: 'test' });

    assert.ok(entity.id.toString());
  });

  it('should create a new entity with props and id', () => {
    const entity = new MockEntity({ name: 'test' }, new Id('123'));

    assert.equal(entity.id.toString(), '123');
  });

  it('should return the entity as an object', () => {
    const entity = new MockEntity({ name: 'test' }, new Id('123'));

    assert.deepEqual(entity.toObject(), { name: 'test', id: new Id('123') });
  });

  it('should throw an error if the props are invalid', () => {
    assert.throws(() => {
      new MockEntity({ name: 'invalid' });
    }, InvalidEntityCreationError);
  });
});
