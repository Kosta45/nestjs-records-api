// Было в 21 домашке:

// import { Injectable, NestMiddleware, ForbiddenException } from '@nestjs/common';
// import { ConfigService } from '@nestjs/config';
// import { Request, Response, NextFunction } from 'express';

// @Injectable()
// export class ApiKeyMiddleware implements NestMiddleware {
//   constructor(private readonly configService: ConfigService) {}

//   use(req: Request, res: Response, next: NextFunction) {
//     const apiKey = req.headers['api_key'];
//     const expectedKey = this.configService.get<string>('API_KEY');

//     if (!expectedKey || apiKey !== expectedKey) {
//       throw new ForbiddenException('Invalid API key');
//     }

//     next();
//   }
// }

// -----------------------------
// В 22 домашке:
