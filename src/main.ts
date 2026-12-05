import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';

import { AppModule } from './app.module';
import { LoggingInterceptor } from './logging/logging.interceptor';

import { GlobalExceptionFilter } from './filters/global-exception/global-exception.filter';
import { ForbiddenExceptionFilter } from './filters/forbidden-exception/forbidden-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  app.useGlobalFilters(
    new GlobalExceptionFilter(),
    new ForbiddenExceptionFilter(),
  );

  app.useGlobalInterceptors(new LoggingInterceptor());

  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();
