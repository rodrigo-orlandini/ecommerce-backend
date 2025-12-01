import assert from 'node:assert';
import { describe, it } from 'node:test';
import { User, UserProps } from './user';
import { Id } from 'src/@core/id';
import { Email } from '../value-objects/email';
import { InvalidEntityCreationError } from 'src/@shared/error/invalid-entity-creation-error';

class MockUser extends User {
  constructor(props: UserProps, id?: Id) {
    const validationResult = MockUser.validate(props);

    if (!validationResult.success) {
      throw validationResult.error;
    }

    super(props, id);
  }
}

describe('User', () => {
  it('should create a new user', () => {
    const email = Email.create('john.doe@example.com');

    const user = new MockUser({
      name: 'John Doe',
      email,
      password: 'password',
      active: true,
    });

    assert.equal(user.name, 'John Doe');
    assert.equal(user.email.getValue(), 'john.doe@example.com');
    assert.equal(user.isActive(), true);
  });

  it('should throw an error if the user is invalid', () => {
    const email = Email.create('john.doe@example.com');

    const invalidUsersList = [
      { name: '', email, password: 'password', active: true },
      { name: 'John Doe', email, password: '', active: true },
    ];

    for (const user of invalidUsersList) {
      assert.throws(() => new MockUser(user), InvalidEntityCreationError);
    }
  });
});
