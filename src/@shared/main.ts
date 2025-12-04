import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { writeFileSync, existsSync } from 'node:fs';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Configuração do CORS
  app.enableCors();

  // Configuração do Pipe de validação para as requisições
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
    }),
  );

  // Configuração do Swagger
  const swaggerConfig = new DocumentBuilder()
    .setTitle('API Ecommerce')
    .setDescription('API do sistema de e-commerce')
    .setVersion('1.0')
    .addTag('authentication')
    .build();

  const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api', app, swaggerDocument);

  // Geração do arquivo swagger.json para o backend
  writeFileSync('swagger.json', JSON.stringify(swaggerDocument, null, 2));
  console.log('Documentação gerada com sucesso para o backend');

  // Geração do arquivo swagger.json para o frontend se a pasta frontend existir na mesma pasta do backend
  if (existsSync('../frontend')) {
    console.log('Documentação gerada com sucesso para o frontend');
    writeFileSync(
      '../frontend/swagger.json',
      JSON.stringify(swaggerDocument, null, 2),
    );
  }

  // Inicialização do servidor
  await app.listen(process.env.PORT ?? 8000);
}

bootstrap();
