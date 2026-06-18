import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import type { ICreateTasks } from './interfaces/tasks.interface';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TaskController {
  constructor(private readonly taskService: TasksService) {}

  @MessagePattern('create_task')
  create(dto: ICreateTasks) {
    return this.taskService.create(dto);
  }

  @MessagePattern('get_tasks')
  getTasks(userId: string) {
    return this.taskService.findAll(userId);
  }

  @MessagePattern('get_tasks_id')
  getTasksById({ id, userId }: { id: string; userId: string }) {
    return this.taskService.findOne(id, userId);
  }
}
