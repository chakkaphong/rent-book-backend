import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from 'prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { IAuthService, LoginDto, IRegisterDto, ILoginResponse, IRegisterResponse } from './interfaces/auth.interface';


@Injectable()
export class AuthService implements IAuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService
  ) { }

  async login(loginDtoReq: LoginDto): Promise<ILoginResponse> {
    try {
      const user = await this.prisma.user.findUnique({ where: { username: loginDtoReq.username } })
      if (!user) {
        throw new UnauthorizedException('Invalid username or password');
      }

      const isValid = await bcrypt.compare(loginDtoReq.password, user.password)
      if (!isValid) {
        throw new UnauthorizedException('Invalid username or password');
      }

      const payload = { sub: user.id, username: user.username, isAdmin: user.isAdmin };
      const accessToken = this.jwtService.sign(payload);


      return {
        access_token: accessToken,
      }
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Something went wrong',
      };
    }
  }


  async register(loginDtoReq: IRegisterDto): Promise<IRegisterResponse> {
    try {
      const hashed = await bcrypt.hash(loginDtoReq.password, 10);

      const user = await this.prisma.user.create({
        data: { username: loginDtoReq.username, password: hashed, isAdmin: false },
      });

      const payload = { sub: user.id, username: user.username, isAdmin: user.isAdmin };
      const accessToken = this.jwtService.sign(payload);


      return {
        access_token: accessToken,
      }

    } catch (error) {
      return {
        success: false,
        message: error.message || 'Something went wrong',
      };
    }
  }
}
