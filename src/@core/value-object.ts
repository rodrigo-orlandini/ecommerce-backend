import { ValidationResult } from 'src/@shared/types/validation-function';

export abstract class ValueObject<T> {
  protected readonly value: T;

  protected constructor(value: T) {
    this.value = value;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  protected static validate(_value: any): ValidationResult {
    return { success: true };
  }

  getValue(): T {
    return this.value;
  }
}
