import { Module } from '@nestjs/common';

import { MongooseModule } from '@nestjs/mongoose';
import { Tasks, TasksSchema } from './schema/tasks.schema';
import { TasksService } from './tasks.service';
import { TaskController } from './tasks.controller';
@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/microservices-todo'),
    MongooseModule.forFeature([{ name: Tasks.name, schema: TasksSchema }]),
  ],
  controllers: [TaskController],
  providers: [TasksService],
})
export class TasksModule {}
