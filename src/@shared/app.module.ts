import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthenticationModule } from 'src/authentication/infrastructure/authentication.module';
import { ProductsModule } from 'src/products/infrastructure/products.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    AuthenticationModule,
    ProductsModule,
  ],
})
export class AppModule {}
