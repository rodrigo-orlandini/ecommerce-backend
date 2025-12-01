import assert from 'node:assert';
import { Id } from './id';
import { describe, it } from 'node:test';

describe('Id', () => {
  it('should create a new id from scratch', () => {
    const id = new Id();

    assert.ok(id.toString());
  });

  it('should create a new id from a string', () => {
    const id = new Id('123');

    assert.equal(id.toString(), '123');
  });
});
