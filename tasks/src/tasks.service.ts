import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { TaskDocument, Tasks } from './schema/tasks.schema';
import { ICreateTasks } from './interfaces/tasks.interface';

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Tasks.name) private tasksModel: Model<TaskDocument>,
  ) {}

  async create(dto: ICreateTasks) {
    const { title, content, status, userId } = dto;
    const task = await this.tasksModel.create({
      userId,
      title,
      content,
      status,
    });
    return task;
  }

  async findAll(userId: string) {
    return this.tasksModel.find({ userId });
  }

  async findOne(id: string, userId: string) {
    return this.tasksModel.findOne({ _id: id, userId });
  }
}
