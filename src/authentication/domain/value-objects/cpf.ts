import { ValueObject } from 'src/@core/value-object';
import { InvalidValueObjectCreationError } from 'src/@shared/error/invalid-value-object-creation-error';
import { ValidationResult } from 'src/@shared/types/validation-function';

export class Cpf extends ValueObject<string> {
  private constructor(value: string) {
    super(value);
  }

  static create(value: string): Cpf {
    const validationResult = this.validate(value);

    if (!validationResult.success) {
      throw validationResult.error;
    }

    return new Cpf(value);
  }

  protected static validate(value: string): ValidationResult {
    // CPF precisa ter 11 dígitos (sem pontuação)
    if (value.length !== 11) {
      const error = new InvalidValueObjectCreationError('Cpf');

      return { success: false, error };
    }

    return { success: true };
  }

  getMaskedValue(): string {
    const firstPart = this.value.slice(0, 3);
    const secondPart = this.value.slice(3, 6);
    const thirdPart = this.value.slice(6, 9);
    const fourthPart = this.value.slice(9, 11);

    return `${firstPart}.${secondPart}.${thirdPart}-${fourthPart}`;
  }
}
