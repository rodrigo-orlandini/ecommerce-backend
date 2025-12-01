import assert from 'node:assert';
import { describe, it } from 'node:test';
import { InvalidValueObjectCreationError } from 'src/@shared/error/invalid-value-object-creation-error';
import { Cpf } from './cpf';

describe('Cpf', () => {
  it('should create a new cpf', () => {
    const cpf = Cpf.create('12345678900');

    assert.equal(cpf.getValue(), '12345678900');
    assert.equal(cpf.getMaskedValue(), '123.456.789-00');
  });

  it('should throw an error if the email is invalid', () => {
    const invalidCpfList = ['', '1234567890', '123456789000'];

    for (const cpf of invalidCpfList) {
      assert.throws(() => {
        Cpf.create(cpf);
      }, InvalidValueObjectCreationError);
    }
  });
});
