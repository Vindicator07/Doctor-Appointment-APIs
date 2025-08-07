import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule, OpenAPIObject } from '@nestjs/swagger';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Doctor Appointment API')
    .setDescription(
      'API documentation for the Doctor Appointment Booking System',
    )
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(
    app,
    swaggerConfig as unknown as Omit<OpenAPIObject, 'paths'>,
  );
  SwaggerModule.setup('api-docs', app, document);

  await app.listen(3000);
}

void bootstrap();
