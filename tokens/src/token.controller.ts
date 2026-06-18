import { Controller } from "@nestjs/common";
import { MessagePattern } from "@nestjs/microservices";
import type { ICreateToken, IToken } from "./interfaces/token.interface";
import { TokenService } from "./token.service";

@Controller()
export class TokenController {
  constructor(private readonly tokenService: TokenService) {}

  @MessagePattern("create_user_token")
  createUserToken(dto: ICreateToken) {
    return this.tokenService.createToken(dto);
  }

  @MessagePattern("verify_token")
  verifyToken(dto: IToken) {
    return this.tokenService.verifyToken(dto.token);
  }
}
