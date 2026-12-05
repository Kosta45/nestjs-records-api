import { Module } from '@nestjs/common';
import { CommonModule } from '../common/common.module';
import { RecordController } from './record.controller';
import { RecordService } from './record.service';
import { ApiKeyGuard } from '../api-key/api-key.guard';

@Module({
  imports: [CommonModule],
  controllers: [RecordController],
  providers: [RecordService, ApiKeyGuard],
})
export class RecordModule {}
