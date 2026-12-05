import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  ForbiddenException,
} from '@nestjs/common';
import { Response } from 'express';

@Catch(ForbiddenException)
export class ForbiddenExceptionFilter implements ExceptionFilter {
  catch(exception: ForbiddenException, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();

    response.status(403).json({
      statusCode: 403,
      message: 'API_KEY is invalid',
      timestamp: new Date().toISOString(),
    });
  }
}
