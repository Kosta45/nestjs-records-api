import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { RecordController } from './record.controller';
import { RecordService } from './record.service';
import { RecordRepository } from './record-repository/record-repository.service';
import { RecordEntity } from './entities/record.entity';
import { ApiKeyGuard } from '../api-key/api-key.guard';

@Module({
  imports: [TypeOrmModule.forFeature([RecordEntity])],
  controllers: [RecordController],
  providers: [RecordService, RecordRepository, ApiKeyGuard],
})
export class RecordModule {}
