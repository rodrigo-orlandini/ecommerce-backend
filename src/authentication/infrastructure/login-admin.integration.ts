import { beforeEach, describe, it } from 'node:test';
import assert from 'node:assert';
import request from 'supertest';
import * as argon2 from 'argon2';
import { setup } from 'test/integration/setup';
import { Id } from 'src/@core/id';
import { PrismaClient } from 'prisma/generated/client';

describe('Login Admin', () => {
  let prisma: PrismaClient;
  let baseUrl: string;

  beforeEach(() => {
    const env = setup();
    prisma = env.prisma;
    baseUrl = env.baseUrl;
  });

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

  it('should not login an admin with wrong password', async () => {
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
      password: 'wrong-password',
    };

    const response = await request(baseUrl)
      .post('/auth/admin/login')
      .send(requestData)
      .expect(400)
      .expect('Content-Type', /json/);

    assert.equal(response.body.message, 'Credenciais inválidas');
  });
});
