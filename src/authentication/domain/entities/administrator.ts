import { Id } from 'src/@core/id';
import { User, UserProps } from './user';

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface AdministratorProps extends UserProps {}

export class Administrator extends User {
  constructor(props: AdministratorProps, id?: Id) {
    super(props, id);
  }

  // Como o administrador não tem props adicionais,
  // não precisamos validar nada aqui.
}
