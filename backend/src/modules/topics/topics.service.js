import { Injectable, Dependencies, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { getModelToken } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { Topic } from './entities/topic.entity.js';

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

@Injectable()
@Dependencies(getModelToken(Topic.name))
export class TopicsService {
  constructor(topicModel) {
    this.topicModel = topicModel;
  }

  buildFilter({ grade, chapter, search }, onlyPublished = true) {
    const filter = {};
    if (onlyPublished) filter.isPublished = true;
    if (grade) filter.grade = grade;
    if (chapter) filter.chapter = chapter;
    if (search) {
      const rx = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [{ title: rx }, { shortDescription: rx }, { chapter: rx }];
    }
    return filter;
  }

  // Ro'yxat uchun og'ir maydonlar (content, formulas) qaytarilmaydi
  async findAll(query, onlyPublished = true) {
    return this.topicModel
      .find(this.buildFilter(query, onlyPublished))
      .select('-content -formulas')
      .sort({ grade: 1, order: 1, title: 1 })
      .lean()
      .exec();
  }

  async filters() {
    const [grades, chapters] = await Promise.all([
      this.topicModel.distinct('grade', { isPublished: true }),
      this.topicModel.distinct('chapter', { isPublished: true }),
    ]);
    return { grades: grades.sort((a, b) => a - b), chapters: chapters.sort() };
  }

  async findBySlug(slug) {
    const topic = await this.topicModel.findOne({ slug: slug.toLowerCase(), isPublished: true }).lean().exec();
    if (!topic) throw new NotFoundException(`"${slug}" mavzusi topilmadi`);
    return topic;
  }

  async create(dto) {
    try {
      return await this.topicModel.create(dto);
    } catch (err) {
      if (err?.code === 11000) throw new ConflictException('Bu slug band');
      throw err;
    }
  }

  assertId(id) {
    if (!mongoose.isValidObjectId(id)) throw new BadRequestException("Noto'g'ri ID");
  }

  async update(id, dto) {
    this.assertId(id);
    try {
      const topic = await this.topicModel.findByIdAndUpdate(id, dto, { new: true, runValidators: true }).exec();
      if (!topic) throw new NotFoundException('Mavzu topilmadi');
      return topic;
    } catch (err) {
      if (err?.code === 11000) throw new ConflictException('Bu slug band');
      throw err;
    }
  }

  async remove(id) {
    this.assertId(id);
    const topic = await this.topicModel.findByIdAndDelete(id).exec();
    if (!topic) throw new NotFoundException('Mavzu topilmadi');
    return { deleted: true };
  }
}
