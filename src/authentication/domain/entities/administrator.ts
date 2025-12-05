import { Id } from 'src/@core/id';
import { User, UserProps, UserRole } from './user';

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface AdministratorProps extends Omit<UserProps, 'role'> {}

export class Administrator extends User {
  constructor(props: AdministratorProps, id?: Id) {
    super(
      {
        ...props,
        role: UserRole.ADMIN,
      },
      id,
    );
  }

  // Como o administrador não tem props adicionais,
  // não precisamos validar nada aqui.
}
