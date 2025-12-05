import assert from 'node:assert';
import { describe, it } from 'node:test';
import { loginAdminUseCaseFactory } from 'test/unit/factories/login-admin-use-case-factory';
import { Email } from 'src/authentication/domain/value-objects/email';
import { WrongCredentialsError } from '../error/wrong-credentials-error';
import { createAdmin } from 'test/unit/helpers/unit-create-admin';

describe('LoginAdminUseCase', () => {
  it('should login an admin', async () => {
    const { useCase, dependencies } = loginAdminUseCaseFactory();

    const admin = await createAdmin(dependencies.usersRepository);

    const input = { email: admin.email, password: 'password' };
    const output = await useCase.execute(input);

    assert.equal(output.success, true);
    if (output.success) {
      assert.equal(output.data.token, admin.id.toString());
    }
  });

  it('should not login an inexistent admin', async () => {
    const { useCase } = loginAdminUseCaseFactory();

    const inexistentEmail = Email.create('inexistent@example.com');

    const input = { email: inexistentEmail, password: 'password' };
    const output = await useCase.execute(input);

    assert.equal(output.success, false);
    if (!output.success) {
      assert.deepEqual(output.error, new WrongCredentialsError());
    }
  });

  it('should not login an admin with wrong password', async () => {
    const { useCase, dependencies } = loginAdminUseCaseFactory();

    const admin = await createAdmin(dependencies.usersRepository);

    const input = { email: admin.email, password: 'wrong-password' };
    const output = await useCase.execute(input);

    assert.equal(output.success, false);
    if (!output.success) {
      assert.deepEqual(output.error, new WrongCredentialsError());
    }
  });
});
