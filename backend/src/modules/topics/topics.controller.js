import {
  Controller, Dependencies, Get, Post, Patch, Delete, Param, Body, Query, UseGuards, HttpCode,
} from '@nestjs/common';
import { ApiTags, ApiQuery, ApiBody, ApiSecurity } from '@nestjs/swagger';
import { TopicsService } from './topics.service.js';
import { AdminGuard } from '../../common/guards/admin.guard.js';
import { DtoValidationPipe } from '../../common/pipes/dto-validation.pipe.js';
import { CreateTopicDto } from './dto/create-topic.dto.js';
import { UpdateTopicDto } from './dto/update-topic.dto.js';
import { QueryTopicDto } from './dto/query-topic.dto.js';

@ApiTags('topics')
@Controller('topics')
@Dependencies(TopicsService)
export class TopicsController {
  constructor(topicsService) {
    this.topicsService = topicsService;
  }

  @Get()
  @ApiQuery({ name: 'grade', required: false, type: Number })
  @ApiQuery({ name: 'chapter', required: false, type: String })
  @ApiQuery({ name: 'search', required: false, type: String })
  findAll(query) {
    return this.topicsService.findAll(query, true);
  }

  // Filtr tugmalari uchun: mavjud sinflar va bo'limlar
  @Get('filters')
  filters() {
    return this.topicsService.filters();
  }

  // Admin: nashr qilinmaganlarni ham ko'rish
  @Get('admin/all')
  @UseGuards(AdminGuard)
  @ApiSecurity('admin-key')
  findAllAdmin(query) {
    return this.topicsService.findAll(query, false);
  }

  @Get(':slug')
  findOne(slug) {
    return this.topicsService.findBySlug(slug);
  }

  @Get(':slug/quiz')
  async getQuiz(slug) {
    const topic = await this.topicsService.findBySlug(slug);
    return { slug: topic.slug, title: topic.title, quiz: topic.quiz || [] };
  }

  @Post(':slug/progress')
  @HttpCode(200)
  saveProgress(slug, body) {
    return {
      ok: true,
      slug,
      savedAt: new Date().toISOString(),
      ...body,
    };
  }

  @Post()
  @UseGuards(AdminGuard)
  @ApiSecurity('admin-key')
  @ApiBody({ type: CreateTopicDto })
  create(dto) {
    return this.topicsService.create(dto);
  }

  @Patch(':id')
  @UseGuards(AdminGuard)
  @ApiSecurity('admin-key')
  @ApiBody({ type: UpdateTopicDto })
  update(id, dto) {
    return this.topicsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(200)
  @UseGuards(AdminGuard)
  @ApiSecurity('admin-key')
  remove(id) {
    return this.topicsService.remove(id);
  }
}

// Apply parameter decorators explicitly so SWC/Babel legacy decorator transforms work reliably in ESM
Query(new DtoValidationPipe(QueryTopicDto))(TopicsController.prototype, 'findAll', 0);
Query(new DtoValidationPipe(QueryTopicDto))(TopicsController.prototype, 'findAllAdmin', 0);
Param('slug')(TopicsController.prototype, 'findOne', 0);
Param('slug')(TopicsController.prototype, 'getQuiz', 0);
Param('slug')(TopicsController.prototype, 'saveProgress', 0);
Body()(TopicsController.prototype, 'saveProgress', 1);
Body(new DtoValidationPipe(CreateTopicDto))(TopicsController.prototype, 'create', 0);
Param('id')(TopicsController.prototype, 'update', 0);
Body(new DtoValidationPipe(UpdateTopicDto))(TopicsController.prototype, 'update', 1);
Param('id')(TopicsController.prototype, 'remove', 0);
