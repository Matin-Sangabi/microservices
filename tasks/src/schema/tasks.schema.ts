import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { TasksStatus } from './tasks.enums';
import { HydratedDocument, Types } from 'mongoose';
@Schema()
export class Tasks {
  @Prop({ required: true })
  title!: string;

  @Prop({ required: true })
  content!: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId!: string;

  @Prop({ enum: TasksStatus, default: TasksStatus.PENDING })
  status!: string;
}

export type TaskDocument = HydratedDocument<Tasks>;
export const TasksSchema = SchemaFactory.createForClass(Tasks);
