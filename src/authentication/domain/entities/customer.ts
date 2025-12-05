import { Id } from 'src/@core/id';
import { User, UserProps, UserRole } from './user';
import { Cpf } from '../value-objects/cpf';
import { Phone } from '../value-objects/phone';
import { ValidationResult } from 'src/@shared/types/validation-function';
import { InvalidEntityCreationError } from 'src/@shared/error/invalid-entity-creation-error';

export interface CustomerProps extends Omit<UserProps, 'role'> {
  cpf: Cpf;
  phone?: Phone;
  birthDate?: Date;
  createdAt: Date;
}

export class Customer extends User {
  constructor(props: CustomerProps, id?: Id) {
    const userProps: UserProps = {
      ...props,
      role: UserRole.CUSTOMER,
    };

    const validationResult = Customer.validate(userProps);

    if (!validationResult.success) {
      throw validationResult.error;
    }

    super(userProps, id);
  }

  protected static validate(props: UserProps): ValidationResult {
    const parentResult = User.validate(props);
    if (!parentResult.success) {
      return parentResult;
    }

    const customerProps = props as unknown as CustomerProps;
    const { createdAt } = customerProps;

    if (!createdAt) {
      const error = new InvalidEntityCreationError('User');

      return { success: false, error };

      // Os campos phone e birthDate são opcionais
      // Os campos cpf e phone são validados nos Value Objects
    }

    return { success: true };
  }

  get cpf(): Cpf {
    return (this.props as unknown as CustomerProps).cpf;
  }

  get phone(): Phone | undefined {
    return (this.props as unknown as CustomerProps).phone;
  }

  get birthDate(): Date | undefined {
    return (this.props as unknown as CustomerProps).birthDate;
  }

  get createdAt(): Date {
    return (this.props as unknown as CustomerProps).createdAt;
  }
}
