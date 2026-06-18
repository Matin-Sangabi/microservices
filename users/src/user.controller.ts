import { Controller } from '@nestjs/common';
import { UserService } from './user.service';
import { MessagePattern } from '@nestjs/microservices';
import type { ILoginUser, IRegisterUser } from './interfaces/user.interface';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @MessagePattern('register')
  register(createUserDto: IRegisterUser) {
    return this.userService.register(createUserDto);
  }

  @MessagePattern('login')
  login(loginUserDto: ILoginUser) {
    return this.userService.login(loginUserDto);
  }

  @MessagePattern('get_user')
  getUser(id: string) {
    return this.userService.findOne(id);
  }
}
