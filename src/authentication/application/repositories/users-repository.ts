import { Administrator } from 'src/authentication/domain/entities/administrator';
import { Email } from 'src/authentication/domain/value-objects/email';

export interface UsersRepository {
  findAdminByEmail(email: Email): Promise<Administrator | null>;
}
