import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { HttpArgumentsHost } from "@nestjs/common/interfaces";
import { ClientProxy } from "@nestjs/microservices";
import { lastValueFrom, Observable } from "rxjs";
import { Request } from "express";

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    @Inject("USER_SERVICE") private readonly userClientService: ClientProxy,
    @Inject("TOKEN_SERVICE") private readonly tokenClientService: ClientProxy,
  ) {}
  async canActivate(context: ExecutionContext) {
    const httpContext: HttpArgumentsHost = context.switchToHttp();
    const request: Request = httpContext.getRequest();
    const { authorization = undefined } = request?.headers;
    if (!authorization) {
      throw new UnauthorizedException("authorization header is required");
    }

    const [bearer, token] = authorization.split(" ");
    if (!bearer || bearer.toLowerCase() !== "bearer") {
      throw new UnauthorizedException(
        "authorization Bearer header is required",
      );
    }

    if (!token)
      throw new UnauthorizedException("authorization Token header is required");

    const verifyToken = await lastValueFrom(
      this.tokenClientService.send("verify_token", { token }),
    );

    if (!verifyToken || verifyToken?.error)
      throw new UnauthorizedException("User not found");

    const { data } = verifyToken;

    if (!data || !data?.userId)
      throw new UnauthorizedException("User not found");

    const userResponse = await lastValueFrom(
      this.userClientService.send("get_user", data?.userId),
    );

    if (userResponse?.error || !userResponse?.data)
      throw new UnauthorizedException("User not found");

    request.user = userResponse?.data;

    return true;
  }
}
