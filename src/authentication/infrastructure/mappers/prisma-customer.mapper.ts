import { Customer } from 'src/authentication/domain/entities/customer';
import { Prisma } from 'prisma/generated/client';
import { Email } from 'src/authentication/domain/value-objects/email';
import { Cpf } from 'src/authentication/domain/value-objects/cpf';
import { Phone } from 'src/authentication/domain/value-objects/phone';
import { Id } from 'src/@core/id';

export class PrismaCustomerMapper {
  static toDomain(customer: Prisma.CustomersModel): Customer {
    return new Customer(
      {
        name: customer.name,
        email: Email.create(customer.email),
        password: customer.password,
        active: customer.active,
        cpf: Cpf.create(customer.cpf),
        createdAt: customer.createdAt,
        birthDate: customer.birthDate
          ? new Date(customer.birthDate)
          : undefined,
        phone: customer.phone ? Phone.create(customer.phone) : undefined,
      },
      new Id(customer.id),
    );
  }
}
