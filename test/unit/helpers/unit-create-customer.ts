import { Email } from 'src/authentication/domain/value-objects/email';
import * as argon2 from 'argon2';
import { StubUsersRepository } from '../repositories/stub-users-repository';
import { Customer } from 'src/authentication/domain/entities/customer';
import { Cpf } from 'src/authentication/domain/value-objects/cpf';

export const createCustomer = async (usersRepository: StubUsersRepository) => {
  const email = Email.create('customer@example.com');
  const cpf = Cpf.create('12345678900');
  const password = await argon2.hash('password');

  const customer = new Customer({
    name: 'Customer',
    email,
    password,
    active: true,
    cpf,
    createdAt: new Date(),
  });

  usersRepository.createCustomer(customer);

  return customer;
};
