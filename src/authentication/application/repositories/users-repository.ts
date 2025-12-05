import { Administrator } from 'src/authentication/domain/entities/administrator';
import { Customer } from 'src/authentication/domain/entities/customer';
import { Email } from 'src/authentication/domain/value-objects/email';
import { Id } from 'src/@core/id';

export interface UsersRepository {
  findById(id: Id): Promise<Administrator | Customer | null>;
  findAdminByEmail(email: Email): Promise<Administrator | null>;
}
