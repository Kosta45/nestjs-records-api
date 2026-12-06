import { Injectable, NotFoundException } from '@nestjs/common';

import { RecordRepository } from './record-repository/record-repository.service';
import { CreateRecordDto } from './dto/create-record.dto';
import { UpdateRecordDto } from './dto/update-record.dto';

@Injectable()
export class RecordService {
  constructor(private readonly recordRepository: RecordRepository) {}

  async create(createRecordDto: CreateRecordDto) {
    return this.recordRepository.create({
      name: createRecordDto.name,
      content: Buffer.from(createRecordDto.content).toString('base64'),
    });
  }

  findAll() {
    return this.recordRepository.findAll();
  }

  async findOne(id: number) {
    const record = await this.recordRepository.findOne(id);

    if (!record) {
      throw new NotFoundException(`Record with ID ${id} not found`);
    }

    return record;
  }

  async findOneDecoded(id: number) {
    const record = await this.findOne(id);

    return {
      ...record,
      content: Buffer.from(record.content, 'base64').toString('utf8'),
    };
  }

  async update(id: number, updateRecordDto: UpdateRecordDto) {
    await this.findOne(id);

    const updatedRecord = await this.recordRepository.update(id, {
      name: updateRecordDto.name,
      content: Buffer.from(updateRecordDto.content).toString('base64'),
    });

    if (!updatedRecord) {
      throw new NotFoundException(`Record with ID ${id} not found`);
    }

    return updatedRecord;
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.recordRepository.remove(id);
  }
}
