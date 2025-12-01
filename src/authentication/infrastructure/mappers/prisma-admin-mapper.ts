import { Prisma } from 'prisma/generated/client';
import { Id } from 'src/@core/id';
import { Administrator } from 'src/authentication/domain/entities/administrator';
import { Email } from 'src/authentication/domain/value-objects/email';

export class PrismaAdminMapper {
  static toDomain(admin: Prisma.AdministratorsModel): Administrator {
    return new Administrator(
      {
        name: admin.name,
        email: Email.create(admin.email),
        password: admin.password,
        active: admin.active,
      },
      new Id(admin.id),
    );
  }
}
