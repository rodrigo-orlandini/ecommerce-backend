import { Administrator } from 'src/authentication/domain/entities/administrator';
import { Email } from 'src/authentication/domain/value-objects/email';
import * as argon2 from 'argon2';
import { StubUsersRepository } from '../repositories/stub-users-repository';

export const createAdmin = async (usersRepository: StubUsersRepository) => {
  const email = Email.create('admin@example.com');
  const password = await argon2.hash('password');

  const admin = new Administrator({
    name: 'Admin',
    email,
    password,
    active: true,
  });

  usersRepository.createAdmin(admin);

  return admin;
};
