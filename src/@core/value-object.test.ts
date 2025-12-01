import assert from 'node:assert';
import { describe, it } from 'node:test';
import { ValueObject } from './value-object';
import { InvalidValueObjectCreationError } from 'src/@shared/error/invalid-value-object-creation-error';
import { ValidationResult } from 'src/@shared/types/validation-function';

class MockValueObject extends ValueObject<string> {
  constructor(value: string) {
    const validationResult = MockValueObject.validate(value);

    if (!validationResult.success) {
      throw validationResult.error;
    }

    super(value);
  }

  protected static validate(value: string): ValidationResult {
    if (value !== 'test') {
      const error = new InvalidValueObjectCreationError('MockValueObject');

      return { success: false, error };
    }

    return { success: true };
  }
}

describe('ValueObject', () => {
  it('should create a new value object', () => {
    const valueObject = new MockValueObject('test');

    assert.equal(valueObject.getValue(), 'test');
  });

  it('should throw an error if the value is invalid', () => {
    assert.throws(() => {
      new MockValueObject('invalid');
    }, InvalidValueObjectCreationError);
  });
});
