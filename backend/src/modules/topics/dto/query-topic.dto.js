import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class QueryTopicDto {
  @IsOptional() @Type(() => Number) @IsInt() @Min(5) @Max(11)
  grade;

  @IsOptional() @IsString()
  chapter;

  @IsOptional() @IsString()
  search;
}
