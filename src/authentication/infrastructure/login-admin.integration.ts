import { describe, it } from 'node:test';
import assert from 'node:assert';
import { setup } from 'test/integration/setup';
import { Id } from 'src/@core/id';
import * as argon2 from 'argon2';
import request from 'supertest';

describe('Login Admin', () => {
  const { prisma, baseUrl } = setup();

  it('should login an admin', async () => {
    const password = await argon2.hash('password');

    await prisma.administrators.create({
      data: {
        id: new Id().toString(),
        name: 'John Doe',
        email: 'john.doe@example.com',
        password,
        active: true,
      },
    });

    const requestData = {
      email: 'john.doe@example.com',
      password: 'password',
    };

    const response = await request(baseUrl)
      .post('/auth/admin/login')
      .send(requestData)
      .expect(200)
      .expect('Content-Type', /json/);

    const { token } = response.body;
    assert.equal(typeof token, 'string');
  });
});
