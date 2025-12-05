import assert from 'node:assert';
import { describe, it } from 'node:test';
import { Customer } from './customer';
import { Email } from '../value-objects/email';
import { Cpf } from '../value-objects/cpf';
import { Phone } from '../value-objects/phone';
import { UserRole } from './user';

describe('Customer', () => {
  it('should create a complete new customer', () => {
    const email = Email.create('john.doe@example.com');
    const cpf = Cpf.create('12345678900');
    const phone = Phone.create('011912345678');

    const createdAt = new Date();
    const birthDate = new Date(1990, 1, 1);

    const customer = new Customer({
      cpf,
      phone,
      email,
      name: 'John Doe',
      password: 'password',
      active: true,
      createdAt,
      birthDate,
    });

    assert.equal(customer.name, 'John Doe');
    assert.equal(customer.email.getValue(), 'john.doe@example.com');
    assert.equal(customer.cpf.getMaskedValue(), '123.456.789-00');
    assert.equal(customer.phone?.getMaskedValue(), '(011) 91234-5678');
    assert.equal(customer.birthDate?.toISOString(), birthDate.toISOString());
    assert.equal(customer.createdAt.toISOString(), createdAt.toISOString());
    assert.equal(customer.role, UserRole.CUSTOMER);
  });

  it('should create a partial new customer', () => {
    const email = Email.create('john.doe@example.com');
    const cpf = Cpf.create('12345678900');

    const createdAt = new Date();

    const customer = new Customer({
      cpf,
      email,
      name: 'John Doe',
      password: 'password',
      active: true,
      createdAt,
    });

    assert.equal(customer.name, 'John Doe');
    assert.equal(customer.email.getValue(), 'john.doe@example.com');
    assert.equal(customer.cpf.getMaskedValue(), '123.456.789-00');
    assert.equal(customer.createdAt.toISOString(), createdAt.toISOString());
  });
});
