import { TasksStatus } from 'src/schema/tasks.enums';

export interface ICreateTasks {
  userId: string;
  title: string;
  content: string;
  status: TasksStatus;
}
