import {
  IsArray, IsBoolean, IsIn, IsInt, IsOptional, IsString, Matches, Max, Min, MinLength, ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class FormulaSymbolDto {
  @IsString() symbol;
  @IsString() meaning;
}

export class FormulaDto {
  @IsString() @MinLength(1) latex;
  @IsOptional() @IsString() description;
  @IsOptional() @IsArray() @ValidateNested({ each: true }) @Type(() => FormulaSymbolDto)
  symbols;
}

export class CreateTopicDto {
  @ApiProperty({ type: String, example: 'Arximed kuchi' })
  @IsString() @MinLength(2)
  title;

  @ApiProperty({ type: String, example: 'arximed-kuchi' })
  @IsString() @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, { message: 'slug faqat kichik harf, raqam va "-" dan iborat bo\'lsin' })
  slug;

  @ApiProperty({ type: Number, example: 7 })
  @IsInt() @Min(5) @Max(11)
  grade;

  @ApiProperty({ type: String, example: 'Suyuqlik va gazlar' })
  @IsString() @MinLength(2)
  chapter;

  @ApiProperty({ type: String, required: false })
  @IsOptional() @IsString()
  shortDescription;

  @ApiProperty({ type: String, required: false, description: 'Nazariya (markdown)' })
  @IsOptional() @IsString()
  content;

  @ApiProperty({
    required: false,
    type: 'array',
    items: { type: 'object', properties: { latex: { type: 'string' }, description: { type: 'string' } } },
  })
  @IsOptional() @IsArray() @ValidateNested({ each: true }) @Type(() => FormulaDto)
  formulas;

  @ApiProperty({ type: String, required: false, example: 'archimedes' })
  @IsOptional() @IsString()
  simulationKey;

  @ApiProperty({ type: String, required: false })
  @IsOptional() @IsString()
  icon;

  @ApiProperty({ type: String, required: false })
  @IsOptional() @IsString()
  coverImage;

  @ApiProperty({ enum: ['easy', 'medium', 'hard'], required: false })
  @IsOptional() @IsIn(['easy', 'medium', 'hard'])
  difficulty;

  @ApiProperty({ type: Number, required: false })
  @IsOptional() @IsInt()
  order;

  @ApiProperty({ type: Boolean, required: false })
  @IsOptional() @IsBoolean()
  isPublished;
}
