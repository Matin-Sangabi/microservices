import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsString } from "class-validator";
export enum TasksStatus {
  DONE = "DONE",
  PENDING = "PENDING",
  CANCELED = "CANCELED",
}

export class CreateTaskDto {
  @ApiProperty({ example: "test" })
  @IsString()
  title!: string;

  @ApiProperty({ example: "test" })
  @IsString()
  content!: string;

  @ApiProperty({ example: TasksStatus.PENDING, enum: TasksStatus })
  @IsString()
  @IsEnum(TasksStatus)
  status!: string;
}
