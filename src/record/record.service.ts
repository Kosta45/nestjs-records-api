import { Injectable, NotFoundException } from '@nestjs/common';
import { HashService } from '../common/hash.service';
import { CreateRecordDto } from './dto/create-record.dto';
import { UpdateRecordDto } from './dto/update-record.dto';

export interface Record {
  id: number;
  name: string;
  content: string;
}

@Injectable()
export class RecordService {
  private records: Record[] = [];
  private nextId = 1;

  constructor(private readonly hashService: HashService) {}

  create(createRecordDto: CreateRecordDto): Record {
    const record: Record = {
      id: this.nextId++,
      name: createRecordDto.name,
      content: this.hashService.EncodeString(createRecordDto.content),
    };

    this.records.push(record);

    return record;
  }

  findAll(): Record[] {
    return this.records;
  }

  findOne(id: number): Record {
    const record = this.records.find((item) => item.id === id);

    if (!record) {
      throw new NotFoundException(`Record with ID ${id} not found`);
    }

    return record;
  }

  findOneDecoded(id: number): Record {
    const record = this.findOne(id);

    return {
      ...record,
      content: this.hashService.DecodeString(record.content),
    };
  }

  update(id: number, updateRecordDto: UpdateRecordDto): Record {
    const record = this.findOne(id);

    if (updateRecordDto.name !== undefined) {
      record.name = updateRecordDto.name;
    }

    if (updateRecordDto.content !== undefined) {
      record.content = this.hashService.EncodeString(updateRecordDto.content);
    }

    return record;
  }

  remove(id: number): void {
    this.findOne(id);
    this.records = this.records.filter((item) => item.id !== id);
  }
}
