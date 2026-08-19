import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { UserDocument } from '../users/user.schema';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  generateToken(user: UserDocument): string {
    return this.jwtService.sign({ id: user._id.toString() });
  }

  async register(name: string, email: string, password: string): Promise<{ token: string; user: UserDocument }> {
    const exists = await this.usersService.findByEmail(email);
    if (exists) throw new BadRequestException('Email already registered');
    const user = await this.usersService.create({ name, email, password });
    return { token: this.generateToken(user), user };
  }

  async login(email: string, password: string): Promise<{ token: string; user: UserDocument }> {
    const user = await this.usersService.findByEmail(email);
    if (!user) throw new UnauthorizedException('Invalid email or password');
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new UnauthorizedException('Invalid email or password');
    return { token: this.generateToken(user), user };
  }
}
