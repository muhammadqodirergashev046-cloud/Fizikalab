import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { useMongoDatabase } from '../../database/database.module.js';
import { TopicsController } from './topics.controller.js';
import { TopicsService } from './topics.service.js';
import { Topic, TopicSchema } from './entities/topic.entity.js';

@Module({
  imports: useMongoDatabase ? [MongooseModule.forFeature([{ name: Topic.name, schema: TopicSchema }])] : [],
  controllers: [TopicsController],
  providers: [TopicsService],
  exports: [TopicsService],
})
export class TopicsModule {}
