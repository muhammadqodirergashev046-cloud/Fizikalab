import { BadRequestException } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

/**
 * Sof JavaScript'da parametr turlari (design:paramtypes) yo'q, shuning uchun
 * standart ValidationPipe DTO sinfini bilmaydi. Bu pipe DTO sinfini aniq oladi:
 * @Body(new DtoValidationPipe(CreateTopicDto))
 */
export class DtoValidationPipe {
  constructor(DtoClass) {
    this.DtoClass = DtoClass;
  }

  async transform(value) {
    const instance = plainToInstance(this.DtoClass, value ?? {});
    const errors = await validate(instance, {
      whitelist: true,
      forbidNonWhitelisted: true,
    });
    if (errors.length) {
      const flatten = (errs, prefix = '') =>
        errs.flatMap((e) => [
          ...Object.values(e.constraints || {}).map((m) => (prefix ? `${prefix}: ${m}` : m)),
          ...flatten(e.children || [], `${prefix}${e.property}.`),
        ]);
      throw new BadRequestException({ message: flatten(errors), error: 'Validation failed' });
    }
    return instance;
  }
}
