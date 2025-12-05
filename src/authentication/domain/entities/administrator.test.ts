import assert from 'node:assert';
import { describe, it } from 'node:test';
import { Email } from '../value-objects/email';
import { Administrator } from './administrator';
import { UserRole } from './user';

describe('Administrator', () => {
  it('should create a new administrator', () => {
    const email = Email.create('john.doe@example.com');

    const admin = new Administrator({
      name: 'John Doe',
      email,
      password: 'password',
      active: true,
    });

    assert.equal(admin.name, 'John Doe');
    assert.equal(admin.email.getValue(), 'john.doe@example.com');
    assert.equal(admin.isActive(), true);
    assert.equal(admin.role, UserRole.ADMIN);
  });
});
