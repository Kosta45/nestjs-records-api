import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  HttpException,
} from '@nestjs/common';

import { Request, Response } from 'express';
import { Observable, tap, catchError, throwError } from 'rxjs';

import { randomUUID } from 'crypto';
import { appendFileSync, mkdirSync } from 'fs';
import { join } from 'path';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const ctx = context.switchToHttp();

    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();

    const requestId = randomUUID();
    const requestTime = new Date();

    const date = [
      String(requestTime.getDate()).padStart(2, '0'),
      String(requestTime.getMonth() + 1).padStart(2, '0'),
      requestTime.getFullYear(),
    ].join('-');

    const logsDirectory = join(process.cwd(), 'logs');
    const logFile = join(logsDirectory, `${date}.log`);

    mkdirSync(logsDirectory, { recursive: true });

    const writeLog = (data: object) => {
      appendFileSync(logFile, JSON.stringify(data) + '\n', 'utf8');
    };

    writeLog({
      type: 'request',
      requestId,
      timestamp: requestTime.toISOString(),
      method: request.method,
      url: request.originalUrl,
      query: request.query,
      params: request.params,
      body: request.body,
    });

    return next.handle().pipe(
      tap((responseBody: unknown) => {
        writeLog({
          type: 'response',
          requestId,
          timestamp: new Date().toISOString(),
          statusCode: response.statusCode,
          body: responseBody,
        });
      }),

      catchError((error: unknown) => {
        const statusCode =
          error instanceof HttpException ? error.getStatus() : 500;

        const errorBody =
          error instanceof HttpException
            ? error.getResponse()
            : { message: 'Internal server error' };

        writeLog({
          type: 'response',
          requestId,
          timestamp: new Date().toISOString(),
          statusCode,
          body: errorBody,
        });

        return throwError(() => error);
      }),
    );
  }
}
