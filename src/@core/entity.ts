import { ValidationResult } from 'src/@shared/types/validation-function';
import { Id } from './id';

export abstract class Entity<T> {
  protected readonly _id: Id;
  protected readonly props: T;

  protected constructor(props: T, id?: Id) {
    this._id = id ?? new Id();
    this.props = props;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  protected static validate(_props: any): ValidationResult {
    return { success: true };
  }

  toObject(): T & { id: Id } {
    return { ...this.props, id: this._id };
  }

  get id(): Id {
    return this._id;
  }
}
