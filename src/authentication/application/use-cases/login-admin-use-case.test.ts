import assert from 'node:assert';
import { describe, it } from 'node:test';
import { Administrator } from 'src/authentication/domain/entities/administrator';
import { loginAdminUseCaseFactory } from 'test/unit/factories/login-admin-use-case-factory';
import { Email } from 'src/authentication/domain/value-objects/email';
import * as argon2 from 'argon2';
import { WrongCredentialsError } from '../error/wrong-credentials-error';

const createAdmin = async () => {
  const { useCase, dependencies } = loginAdminUseCaseFactory();
  const usersRepository = dependencies.usersRepository;

  const email = Email.create('admin@example.com');
  const password = await argon2.hash('password');

  const admin = new Administrator({
    name: 'Admin',
    email,
    password,
    active: true,
  });

  usersRepository.createAdmin(admin);

  return { admin, useCase, dependencies };
};

describe('LoginAdminUseCase', () => {
  it('should login an admin', async () => {
    const { admin, useCase } = await createAdmin();

    const input = { email: admin.email, password: 'password' };
    const output = await useCase.execute(input);

    assert.equal(output.success, true);
    if (output.success) {
      assert.equal(output.data.token, admin.id.toString());
    }
  });

  it('should not login an inexistent admin', async () => {
    const { useCase } = await createAdmin();

    const inexistentEmail = Email.create('inexistent@example.com');

    const input = { email: inexistentEmail, password: 'password' };
    const output = await useCase.execute(input);

    assert.equal(output.success, false);
    if (!output.success) {
      assert.deepEqual(output.error, new WrongCredentialsError());
    }
  });

  it('should not login an admin with wrong password', async () => {
    const { admin, useCase } = await createAdmin();

    const input = { email: admin.email, password: 'wrong-password' };
    const output = await useCase.execute(input);

    assert.equal(output.success, false);
    if (!output.success) {
      assert.deepEqual(output.error, new WrongCredentialsError());
    }
  });
});
