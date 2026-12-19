import { Global, Module } from '@nestjs/common';
import { getModelToken, MongooseModule } from '@nestjs/mongoose';
import { execFileSync } from 'node:child_process';
import { databaseConfig } from '../config/database.config.js';
import { Topic } from '../modules/topics/entities/topic.entity.js';
import { createInMemoryTopicModel } from './in-memory-topic.model.js';

function isPortOpenSync(host, port, timeoutMs = 800) {
  try {
    const script = `const net=require('net');const s=new net.Socket();s.setTimeout(${timeoutMs});s.once('connect',()=>process.exit(0));s.once('timeout',()=>process.exit(1));s.once('error',()=>process.exit(1));s.connect(${port},${JSON.stringify(host)});`;
    execFileSync(process.execPath, ['-e', script], { stdio: 'ignore', timeout: timeoutMs + 500 });
    return true;
  } catch {
    return false;
  }
}

const uri = databaseConfig.uri;
const isLocalDefault = uri.includes('127.0.0.1:27017') || uri.includes('localhost:27017');
export const useMongoDatabase = !isLocalDefault || isPortOpenSync('127.0.0.1', 27017);

if (!useMongoDatabase) {
  console.warn('[DatabaseModule] Local MongoDB (27017) topilmadi — in-memory ma\'lumotlar bazasi (8 ta mavzu) ishlatilmoqda.');
}

@Global()
@Module({
  imports: useMongoDatabase ? [MongooseModule.forRoot(uri)] : [],
  providers: useMongoDatabase
    ? []
    : [{ provide: getModelToken(Topic.name), useValue: createInMemoryTopicModel() }],
  exports: useMongoDatabase ? [] : [getModelToken(Topic.name)],
})
export class DatabaseModule {}
