import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(private readonly configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();

    const apiKey = request.header('API_KEY');
    const expectedKey = this.configService.get<string>('API_KEY');

    if (!expectedKey || apiKey !== expectedKey) {
      throw new ForbiddenException();
    }

    return true;
  }
}
