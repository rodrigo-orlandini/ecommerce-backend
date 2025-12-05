import { Entity } from 'src/@core/entity';
import { Id } from 'src/@core/id';
import { InvalidEntityCreationError } from 'src/@shared/error/invalid-entity-creation-error';
import { ValidationResult } from 'src/@shared/types/validation-function';
import { Email } from '../value-objects/email';
import * as argon2 from 'argon2';

export enum UserRole {
  ADMIN = 'ADMIN',
  CUSTOMER = 'CUSTOMER',
}

export interface UserProps {
  name: string;
  email: Email;
  active: boolean;

  // Senha criptografada do usuário
  password: string;

  role: UserRole;
}

export abstract class User extends Entity<UserProps> {
  constructor(props: UserProps, id?: Id) {
    const validationResult = User.validate(props);

    if (!validationResult.success) {
      throw validationResult.error;
    }

    super(props, id);
  }

  protected static validate(props: UserProps): ValidationResult {
    const { name, email, password } = props;

    if (!name || !email || !password) {
      const error = new InvalidEntityCreationError('User');

      return { success: false, error };
    }

    return { success: true };
  }

  get name(): string {
    return this.props.name;
  }

  get email(): Email {
    return this.props.email;
  }

  isActive(): boolean {
    return this.props.active;
  }

  async isPasswordValid(password: string): Promise<boolean> {
    return await argon2.verify(this.props.password, password);
  }

  get role(): UserRole {
    return this.props.role;
  }
}
