import assert from 'node:assert';
import { describe, it } from 'node:test';
import { InvalidValueObjectCreationError } from 'src/@shared/error/invalid-value-object-creation-error';
import { Phone } from './phone';

describe('Phone', () => {
  it('should create a new phone', () => {
    const phone = Phone.create('011912345678');

    assert.equal(phone.getValue(), '011912345678');
    assert.equal(phone.getMaskedValue(), '(011) 91234-5678');
  });

  it('should throw an error if the phone is invalid', () => {
    const invalidPhoneList = ['', '01191234567', '0119123456789'];

    for (const phone of invalidPhoneList) {
      assert.throws(() => {
        Phone.create(phone);
      }, InvalidValueObjectCreationError);
    }
  });
});
