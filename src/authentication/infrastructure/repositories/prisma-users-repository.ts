import { UsersRepository } from 'src/authentication/application/repositories/users-repository';
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/@shared/prisma/prisma.service';
import { Administrator } from 'src/authentication/domain/entities/administrator';
import { Email } from 'src/authentication/domain/value-objects/email';
import { PrismaAdminMapper } from '../mappers/prisma-admin-mapper';
import { Customer } from 'src/authentication/domain/entities/customer';
import { Id } from 'src/@core/id';
import { PrismaCustomerMapper } from '../mappers/prisma-customer.mapper';

@Injectable()
export class PrismaUsersRepository implements UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: Id): Promise<Administrator | Customer | null> {
    const where = { id: id.toString() };

    const [admin, customer] = await Promise.all([
      this.prisma.administrators.findUnique({ where }),
      this.prisma.customers.findUnique({ where }),
    ]);

    if (admin) {
      return PrismaAdminMapper.toDomain(admin);
    }

    if (customer) {
      return PrismaCustomerMapper.toDomain(customer);
    }

    return null;
  }

  async findAdminByEmail(email: Email): Promise<Administrator | null> {
    const admin = await this.prisma.administrators.findUnique({
      where: { email: email.getValue() },
    });

    if (!admin) {
      return null;
    }

    return PrismaAdminMapper.toDomain(admin);
  }
}
