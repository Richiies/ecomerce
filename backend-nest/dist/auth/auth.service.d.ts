import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { UserDocument } from '../users/user.schema';
export declare class AuthService {
    private usersService;
    private jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    generateToken(user: UserDocument): string;
    register(name: string, email: string, password: string): Promise<{
        token: string;
        user: UserDocument;
    }>;
    login(email: string, password: string): Promise<{
        token: string;
        user: UserDocument;
    }>;
}
