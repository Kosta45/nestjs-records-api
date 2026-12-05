import { IsNotEmpty, IsString } from 'class-validator';

export class UpdateRecordDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsNotEmpty()
  content!: string;
}
