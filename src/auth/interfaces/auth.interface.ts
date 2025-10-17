
import { IsString, MinLength } from 'class-validator';

export class LoginDto {
    @IsString()
    username: string;

    @IsString()
    @MinLength(4, { message: 'Password must be at least 4 characters' })
    password: string;
}

export interface IRegisterDto {
    username: string;
    password: string;
}

export interface ILoginResponse {
    access_token?: string;
    success?: boolean;
    message?: string;
}

export interface IRegisterResponse {
    access_token?: string;
    success?: boolean;
    message?: string;
}


export interface IAuthService {
    login(dto: LoginDto): Promise<ILoginResponse>;
    register(dto: IRegisterDto): Promise<IRegisterResponse>;
}