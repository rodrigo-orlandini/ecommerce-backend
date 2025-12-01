import assert from 'node:assert';
import { describe, it } from 'node:test';
import { Email } from './email';
import { InvalidValueObjectCreationError } from 'src/@shared/error/invalid-value-object-creation-error';

describe('Email', () => {
  it('should create a new email', () => {
    const email = Email.create('test@example.com');
    assert.equal(email.getValue(), 'test@example.com');
  });

  it('should throw an error if the email is invalid', () => {
    const invalidEmailsList = [
      '',
      'email',
      '@domain',
      'email@',
      'email@domain',
      'email@domain.',
    ];

    for (const email of invalidEmailsList) {
      assert.throws(() => {
        Email.create(email);
      }, InvalidValueObjectCreationError);
    }
  });
});
