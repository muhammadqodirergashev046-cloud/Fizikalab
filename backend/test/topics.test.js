require('reflect-metadata');
const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const { ForbiddenException, BadRequestException, NotFoundException, ConflictException } = require('@nestjs/common');

const { AdminGuard } = require('../dist/common/guards/admin.guard.js');
const { DtoValidationPipe } = require('../dist/common/pipes/dto-validation.pipe.js');
const { CreateTopicDto } = require('../dist/modules/topics/dto/create-topic.dto.js');
const { QueryTopicDto } = require('../dist/modules/topics/dto/query-topic.dto.js');
const { UpdateTopicDto } = require('../dist/modules/topics/dto/update-topic.dto.js');
const { TopicsService } = require('../dist/modules/topics/topics.service.js');
const { topicsData } = require('../dist/seed/topics.data.js');

describe('AdminGuard', () => {
  const guard = new AdminGuard();
  const makeCtx = (headers = {}) => ({
    switchToHttp: () => ({ getRequest: () => ({ headers }) }),
  });

  test('ADMIN_API_KEY mos kelsa ruxsat beradi', () => {
    const prev = process.env.ADMIN_API_KEY;
    process.env.ADMIN_API_KEY = 'secret-test-key';
    try {
      assert.equal(guard.canActivate(makeCtx({ 'x-admin-key': 'secret-test-key' })), true);
    } finally {
      if (prev === undefined) delete process.env.ADMIN_API_KEY;
      else process.env.ADMIN_API_KEY = prev;
    }
  });

  test('noto\'g\'ri kalitda ForbiddenException qaytaradi', () => {
    const prev = process.env.ADMIN_API_KEY;
    process.env.ADMIN_API_KEY = 'secret-test-key';
    try {
      assert.throws(() => guard.canActivate(makeCtx({ 'x-admin-key': 'wrong' })), ForbiddenException);
    } finally {
      if (prev === undefined) delete process.env.ADMIN_API_KEY;
      else process.env.ADMIN_API_KEY = prev;
    }
  });
});

describe('DtoValidationPipe', () => {
  test('to\'g\'ri CreateTopicDto o\'tadi', async () => {
    const pipe = new DtoValidationPipe(CreateTopicDto);
    const out = await pipe.transform({
      title: 'Arximed kuchi',
      slug: 'arximed-kuchi',
      grade: 7,
      chapter: 'Mexanika',
    });
    assert.equal(out.title, 'Arximed kuchi');
    assert.equal(out.grade, 7);
  });

  test('noto\'g\'ri slug yoki sinfda BadRequestException qaytaradi', async () => {
    const pipe = new DtoValidationPipe(CreateTopicDto);
    await assert.rejects(
      () => pipe.transform({ title: 'Test', slug: 'BAD SLUG!', grade: 12, chapter: 'Mexanika' }),
      BadRequestException
    );
  });

  test('QueryTopicDto string grade ni songa aylantiradi', async () => {
    const pipe = new DtoValidationPipe(QueryTopicDto);
    const out = await pipe.transform({ grade: '8', search: 'om' });
    assert.equal(out.grade, 8);
    assert.equal(out.search, 'om');
  });

  test('UpdateTopicDto qisman yangilashni qabul qiladi', async () => {
    const pipe = new DtoValidationPipe(UpdateTopicDto);
    const out = await pipe.transform({ title: 'Yangi nom' });
    assert.equal(out.title, 'Yangi nom');
  });
});

describe('TopicsService', () => {
  test('buildFilter filtr va regex qidiruvni to\'g\'ri quradi', () => {
    const service = new TopicsService({});
    const filter = service.buildFilter({ grade: 7, chapter: 'Mexanika', search: 'arx.(kuch)' }, true);
    assert.equal(filter.isPublished, true);
    assert.equal(filter.grade, 7);
    assert.equal(filter.chapter, 'Mexanika');
    assert.equal(Array.isArray(filter.$or), true);
    assert.equal(filter.$or[0].title.test('arx.(kuch)'), true);
  });

  test('noto\'g\'ri ObjectId da BadRequestException qaytaradi', async () => {
    const service = new TopicsService({});
    await assert.rejects(() => service.update('invalid-id', {}), BadRequestException);
    await assert.rejects(() => service.remove('invalid-id'), BadRequestException);
  });

  test('topilmagan slug da NotFoundException qaytaradi', async () => {
    const fakeModel = {
      findOne: () => ({ lean: () => ({ exec: async () => null }) }),
    };
    const service = new TopicsService(fakeModel);
    await assert.rejects(() => service.findBySlug('yoq-mavzu'), NotFoundException);
  });

  test('takroriy slug (11000) da ConflictException qaytaradi', async () => {
    const fakeModel = {
      create: async () => {
        const e = new Error('dup');
        e.code = 11000;
        throw e;
      },
    };
    const service = new TopicsService(fakeModel);
    await assert.rejects(() => service.create({ slug: 'dup' }), ConflictException);
  });
});

describe('topicsData seed', () => {
  test('8 ta mavzu va barchasi haqiqiy CreateTopicDto bo\'lishi kerak', async () => {
    assert.equal(topicsData.length, 8);
    const slugs = new Set(topicsData.map((t) => t.slug));
    assert.equal(slugs.size, 8);
    const pipe = new DtoValidationPipe(CreateTopicDto);
    for (const topic of topicsData) {
      await pipe.transform(topic);
    }
  });
});
