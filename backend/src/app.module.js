import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module.js';
import { TopicsModule } from './modules/topics/topics.module.js';

@Module({
  imports: [
    DatabaseModule,
    TopicsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
