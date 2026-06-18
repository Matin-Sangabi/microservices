import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Inject,
  Param,
  Post,
  Req,
} from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices/client/client-proxy";
import { catchError, lastValueFrom } from "rxjs";
import { Authorization } from "./common/decorators/auth.decoration";
import type { Request } from "express";
import { CreateTaskDto } from "./dto/tasks.dot";

@Controller("tasks")
@Authorization()
export class TaskController {
  constructor(
    @Inject("TASK_SERVICE") private readonly taskClientService: ClientProxy,
  ) {}

  @Post()
  async createTasks(@Body() taskDto: CreateTaskDto, @Req() request: Request) {
    const { _id } = request.user;
    const response = await lastValueFrom(
      this.taskClientService
        .send("create_task", { ...taskDto, userId: _id })
        .pipe(
          catchError((err) => {
            console.log(err);
            throw new BadRequestException(err.message);
          }),
        ),
    );

    return response;
  }

  @Get()
  async getAll(@Req() request: Request) {
    const { _id } = request.user;
    const response = await lastValueFrom(
      this.taskClientService.send("get_tasks", _id).pipe(
        catchError((err) => {
          throw new BadRequestException(err.message);
        }),
      ),
    );

    return response;
  }

  @Get(":id")
  async getUserLogin(@Req() request: Request, @Param("id") id: string) {
    const { _id } = request.user;

    const response = await lastValueFrom(
      this.taskClientService.send("get_tasks_id", { id, userId: _id }).pipe(
        catchError((err) => {
          throw new BadRequestException(err.message);
        }),
      ),
    );

    return response;
  }
}
