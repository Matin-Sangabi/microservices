import { HttpStatus, Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { ICreateToken } from "./interfaces/token.interface";
import { InjectModel } from "@nestjs/mongoose";
import { Token, TokenDocument } from "./schemas/tokens.schemas";
import { Model } from "mongoose";

@Injectable()
export class TokenService {
  constructor(
    private readonly jwtService: JwtService,
    @InjectModel(Token.name) private readonly tokenModel: Model<TokenDocument>,
  ) {}

  async createToken(dto: ICreateToken) {
    const token = this.jwtService.sign(
      { id: dto.user_id },
      { secret: "mySecret@++key", expiresIn: 60 * 60 * 24 },
    );
    const userToken = await this.tokenModel.findOne({ userId: dto.user_id });
    if (userToken) {
      userToken.token = token;
      await userToken?.save();
    } else {
      await this.tokenModel.create({ userId: dto.user_id, token });
    }

    return { message: "Token created", data: token };
  }

  async verifyToken(token: string) {
    try {
      const verified = this.jwtService.verify(token, {
        secret: "mySecret@++key",
      });

      if (verified?.id) {
        const existToken = this.tokenModel.findOne({
          userId: verified?.id,
        });
        if (!existToken) {
          return {
            error: true,
            status: HttpStatus.UNAUTHORIZED,
            message: "Token is expired please login again",
          };
        }
        return { data: { userId: verified?.id } };
      }
    } catch (error) {
      return {
        error: true,
        status: HttpStatus.UNAUTHORIZED,
        message: "Token is expired please login again",
      };
    }
  }
}
