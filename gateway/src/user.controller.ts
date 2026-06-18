import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Inject,
  InternalServerErrorException,
  Post,
  Req,
} from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices/client/client-proxy";
import { UserLoginDto, UserRegisterDto } from "./dto/user.dto";
import { catchError, lastValueFrom } from "rxjs";
import { Authorization } from "./common/decorators/auth.decoration";
import type { Request } from "express";
@Controller("users")
export class UserController {
  constructor(
    @Inject("USER_SERVICE") private readonly userClientService: ClientProxy,
    @Inject("TOKEN_SERVICE") private readonly tokenClientService: ClientProxy,
  ) {}

  @Post("register")
  async register(@Body() userDto: UserRegisterDto) {
    const response = await lastValueFrom(
      this.userClientService.send("register", userDto).pipe(
        catchError((err) => {
          console.log(err);
          throw new BadRequestException(err.message);
        }),
      ),
    );

    return response;
  }

  @Post("login")
  async login(@Body() userDto: UserLoginDto) {
    const response = await lastValueFrom(
      this.userClientService.send("login", userDto).pipe(
        catchError((err) => {
          throw new BadRequestException(err.message);
        }),
      ),
    );

    if (response?.data?._id) {
      const tokenResponse = await lastValueFrom(
        this.tokenClientService
          .send("create_user_token", { user_id: response?.data?._id })
          .pipe(
            catchError((err) => {
              throw new BadRequestException(err.message);
            }),
          ),
      );
      if (tokenResponse?.data) {
        return { data: { ...response?.data, token: tokenResponse?.data } };
      }
    }

    throw new InternalServerErrorException("Something went wrong !");
  }

  @Get("check-login")
  @Authorization()
  async getUserLogin(@Req() request: Request) {
    const { _id } = request.user;

    const response = await lastValueFrom(
      this.userClientService.send("get_user", _id).pipe(
        catchError((err) => {
          throw new BadRequestException(err.message);
        }),
      ),
    );

    return response;
  }

  @Get(":id")
  async getUser(id: string) {
    const response = await lastValueFrom(
      this.userClientService.send("get_user", id).pipe(
        catchError((err) => {
          throw new BadRequestException(err.message);
        }),
      ),
    );

    return response;
  }

  @Get()
  async getAllUsers() {
    const response = await lastValueFrom(
      this.userClientService.send("get_all_users", {}).pipe(
        catchError((err) => {
          throw new BadRequestException(err.message);
        }),
      ),
    );

    return response;
  }
}
