import { ValueObject } from 'src/@core/value-object';
import { InvalidValueObjectCreationError } from 'src/@shared/error/invalid-value-object-creation-error';
import { ValidationResult } from 'src/@shared/types/validation-function';

export class Email extends ValueObject<string> {
  private constructor(value: string) {
    super(value);
  }

  static create(value: string): Email {
    const validationResult = this.validate(value);

    if (!validationResult.success) {
      throw validationResult.error;
    }

    return new Email(value);
  }

  protected static validate(value: string): ValidationResult {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regex.test(value)) {
      const error = new InvalidValueObjectCreationError('Email');

      return { success: false, error };
    }

    return { success: true };
  }
}
