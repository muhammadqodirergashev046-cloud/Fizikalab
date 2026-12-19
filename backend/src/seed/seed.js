import 'reflect-metadata';
import mongoose from 'mongoose';
import { databaseConfig } from '../config/database.config.js';
import { TopicSchema } from '../modules/topics/entities/topic.entity.js';
import { topicsData } from './topics.data.js';

async function run() {
  await mongoose.connect(databaseConfig.uri);
  const Topic = mongoose.model('Topic', TopicSchema);
  const ops = topicsData.map((t) => ({
    updateOne: { filter: { slug: t.slug }, update: { $set: { ...t, isPublished: true } }, upsert: true },
  }));
  const res = await Topic.bulkWrite(ops);
  console.log(`Seed tayyor: ${res.upsertedCount} yangi, ${res.modifiedCount} yangilandi`);
  await mongoose.disconnect();
}

run().catch((e) => { console.error(e); process.exit(1); });
