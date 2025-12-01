import { Id } from 'src/@core/id';
import { UserRole } from 'src/authentication/domain/entities/user';

export interface TokenPayload {
  id: Id;
  role: UserRole;
}

export interface TokenService {
  signAsync(payload: string | TokenPayload): Promise<string>;
}
