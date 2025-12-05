import { ValueObject } from 'src/@core/value-object';
import { InvalidValueObjectCreationError } from 'src/@shared/error/invalid-value-object-creation-error';
import { ValidationResult } from 'src/@shared/types/validation-function';

export class Slug extends ValueObject<string> {
  private constructor(value: string) {
    const slug = value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\-_]+/g, '-')
      .replace(/[_]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');

    super(slug);
  }

  static create(value: string): Slug {
    const validationResult = this.validate(value);

    if (!validationResult.success) {
      throw validationResult.error;
    }

    return new Slug(value);
  }

  protected static validate(value: string): ValidationResult {
    if (!value) {
      const error = new InvalidValueObjectCreationError('Slug');

      return { success: false, error };
    }

    return { success: true };
  }
}
