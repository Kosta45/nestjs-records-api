import { Module } from '@nestjs/common';
import { CommonModule } from '../common/common.module';
import { RecordController } from './record.controller';
import { RecordService } from './record.service';

@Module({
  imports: [CommonModule],
  controllers: [RecordController],
  providers: [RecordService],
})
export class RecordModule {}
