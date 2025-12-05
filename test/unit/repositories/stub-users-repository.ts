import { UsersRepository } from 'src/authentication/application/repositories/users-repository';
import { Administrator } from 'src/authentication/domain/entities/administrator';
import { Customer } from 'src/authentication/domain/entities/customer';
import { Email } from 'src/authentication/domain/value-objects/email';
import { Id } from 'src/@core/id';

export class StubUsersRepository implements UsersRepository {
  public admins: Administrator[] = [];
  public customers: Customer[] = [];

  createAdmin(admin: Administrator): void {
    this.admins.push(admin);
  }

  createCustomer(customer: Customer): void {
    this.customers.push(customer);
  }

  async findById(id: Id): Promise<Administrator | Customer | null> {
    const admin =
      this.admins.find((admin) => admin.id.toString() === id.toString()) ??
      null;

    const customer =
      this.customers.find(
        (customer) => customer.id.toString() === id.toString(),
      ) ?? null;

    return Promise.resolve(admin ?? customer);
  }

  async findAdminByEmail(email: Email): Promise<Administrator | null> {
    const admin =
      this.admins.find(
        (admin) => admin.email.getValue() === email.getValue(),
      ) ?? null;

    return Promise.resolve(admin);
  }
}
