import { ValueObject } from 'src/@core/value-object';
import { InvalidValueObjectCreationError } from 'src/@shared/error/invalid-value-object-creation-error';
import { ValidationResult } from 'src/@shared/types/validation-function';

export class Phone extends ValueObject<string> {
  private constructor(value: string) {
    super(value);
  }

  static create(value: string): Phone {
    const validationResult = this.validate(value);

    if (!validationResult.success) {
      throw validationResult.error;
    }

    return new Phone(value);
  }

  protected static validate(value: string): ValidationResult {
    // Telefone precisa ter 12 dígitos (com DDD)
    if (value.length !== 12) {
      const error = new InvalidValueObjectCreationError('Phone');

      return { success: false, error };
    }

    return { success: true };
  }

  getMaskedValue(): string {
    const firstPart = this.value.slice(0, 3);
    const secondPart = this.value.slice(3, 8);
    const thirdPart = this.value.slice(8, 12);

    return `(${firstPart}) ${secondPart}-${thirdPart}`;
  }
}
