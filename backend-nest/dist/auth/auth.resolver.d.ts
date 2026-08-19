import { AuthService } from './auth.service';
import { AuthResponse } from './auth-response.type';
import { RegisterInput, LoginInput } from './auth.input';
import { UserType } from '../users/user.type';
import type { UserDocument } from '../users/user.schema';
export declare class AuthResolver {
    private authService;
    constructor(authService: AuthService);
    register(input: RegisterInput): Promise<AuthResponse>;
    login(input: LoginInput): Promise<AuthResponse>;
    me(user: UserDocument): UserType;
}
