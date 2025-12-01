import { UsersRepository } from 'src/authentication/application/repositories/users-repository';
import { Administrator } from 'src/authentication/domain/entities/administrator';
import { Email } from 'src/authentication/domain/value-objects/email';

export class StubUsersRepository implements UsersRepository {
  public admins: Administrator[] = [];

  createAdmin(admin: Administrator): void {
    this.admins.push(admin);
  }

  async findAdminByEmail(email: Email): Promise<Administrator | null> {
    const admin =
      this.admins.find(
        (admin) => admin.email.getValue() === email.getValue(),
      ) ?? null;

    return Promise.resolve(admin);
  }
}
