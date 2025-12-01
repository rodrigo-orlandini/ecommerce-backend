import { Id } from 'src/@core/id';
import { User, UserProps } from './user';
import { Cpf } from '../value-objects/cpf';
import { Phone } from '../value-objects/phone';
import { ValidationResult } from 'src/@shared/types/validation-function';
import { InvalidEntityCreationError } from 'src/@shared/error/invalid-entity-creation-error';

export interface CustomerProps extends UserProps {
  cpf: Cpf;
  phone?: Phone;
  birthDate?: Date;
  createdAt: Date;
}

export class Customer extends User {
  constructor(props: CustomerProps, id?: Id) {
    super(props, id);
  }

  protected static validate(props: CustomerProps): ValidationResult {
    const { createdAt } = props;

    if (!createdAt) {
      const error = new InvalidEntityCreationError('User');

      return { success: false, error };

      // Os campos phone e birthDate são opcionais
      // Os campos cpf e phone são validados nos Value Objects
    }

    return { success: true };

    // Não precisamos validar name, email e password aqui,
    // pois eles já são validados na classe User.
  }

  get cpf(): Cpf {
    return (this.props as CustomerProps).cpf;
  }

  get phone(): Phone | undefined {
    return (this.props as CustomerProps).phone;
  }

  get birthDate(): Date | undefined {
    return (this.props as CustomerProps).birthDate;
  }

  get createdAt(): Date {
    return (this.props as CustomerProps).createdAt;
  }
}
