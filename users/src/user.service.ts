import { HttpStatus, Injectable, UnauthorizedException } from "@nestjs/common";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { ConflictException } from "@nestjs/common";
import { User, UserDocument } from "./schemas/user.schema";
import { ILoginUser, IRegisterUser } from "./interfaces/user.interface";
import { PasswordService } from "./password.service";

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private readonly passwordService: PasswordService,
  ) {}
  async register(createUserDto: IRegisterUser) {
    const { email, password, name } = createUserDto;
    const user = await this.findOneByEmail(email);
    if (user) {
      return new ConflictException("User with this email already exists");
    }

    const salt = await this.passwordService.hashPassword(password);
    const newUser = new this.userModel({ name, email, password: salt });
    await newUser.save();
    return {
      id: newUser._id,
      name: newUser.name,
      email: newUser.email,
    };
  }

  async login(loginUserDto: ILoginUser) {
    const { email, password } = loginUserDto;
    const user = await this.findOneByEmail(email);
    if (!user) {
      return new UnauthorizedException("Invalid email or password");
    }
    const isPasswordValid = this.passwordService.verifyPassword(
      password,
      user.password,
    );
    if (!isPasswordValid) {
      return new UnauthorizedException("Invalid email or password");
    }
    return {
      data: { _id: user?._id, name: user?.name },
      message: "User Login Success",
    };
  }

  async findOne(id: string) {
    const user = await this.userModel.findById(id, { password: 0 }).exec();
    if (!user) {
      return {
        error: true,
        message: "User not found",
        status: HttpStatus.UNAUTHORIZED,
      };
    }
    return { data: user };
  }

  findAll(): Promise<UserDocument[]> {
    return this.userModel.find({}, { password: 0 }).exec();
  }

  async findOneByEmail(email: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email }).exec();
  }
}
