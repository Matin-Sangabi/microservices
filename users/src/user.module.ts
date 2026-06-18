import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";
import { User, UserSchema } from "./schemas/user.schema";
import { PasswordService } from "./password.service";
@Module({
  imports: [
    MongooseModule.forRoot("mongodb://localhost:27017/microservices-todo"),
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
  ],
  controllers: [UserController],
  providers: [UserService, PasswordService],
})
export class UserModule {}
