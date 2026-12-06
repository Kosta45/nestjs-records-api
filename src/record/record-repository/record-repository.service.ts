import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { RecordEntity } from '../entities/record.entity';

@Injectable()
export class RecordRepository {
  constructor(
    @InjectRepository(RecordEntity)
    private readonly repository: Repository<RecordEntity>,
  ) {}

  create(data: Partial<RecordEntity>) {
    const record = this.repository.create(data);
    return this.repository.save(record);
  }

  findAll() {
    return this.repository.find();
  }

  findOne(id: number) {
    return this.repository.findOneBy({ id });
  }

  async update(id: number, data: Partial<RecordEntity>) {
    await this.repository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.repository.delete(id);
  }
}
