import { IsNumber, IsString, IsOptional } from 'class-validator';

export class CreateBookDto {
    @IsString()
    title: string;

    @IsString()
    author: string;

    @IsString()
    ISBN: string;

    @IsString()
    publication: string;

    @IsString()
    year: string;

    @IsString()
    cover: string;

    @IsNumber()
    pricePerDay: number;

    @IsNumber()
    totalStock: number;
}

export interface ICreateBookResponse {
    id?: string;
    success?: boolean;
    message?: string;
}

export class UpdateBookDto {
    @IsString()
    id: string;


    @IsOptional()
    @IsString()
    title?: string;

    @IsOptional()
    @IsString()
    author?: string;

    @IsOptional()
    @IsString()
    ISBN?: string;

    @IsOptional()
    @IsString()
    publication?: string;

    @IsOptional()
    @IsString()
    year?: string;

    @IsOptional()
    @IsString()
    cover?: string;

    @IsOptional()
    @IsNumber()
    pricePerDay?: number;
}

export interface IUpdateBookResponse {
    success?: boolean;
    message?: string;
}

export class BookListDto {
    @IsOptional()
    @IsString()
    search?: string;
}

export interface BookListResponse {
    id: string;
    title: string;
    author: string;
    publication: string;
    cover: string;
}

export interface UserData {
    id: string;
    username: string; // แก้ typo
}

export interface RentalData {
    id: string;
    rentDate: string;
    user: UserData; // ต้องตรงกับ Prisma
}

export interface BookDetailResponse {
    id?: string;
    title?: string;
    author?: string;
    publication?: string;
    year?: string;
    cover?: string;
    totalStock?: number;
    ISBN?: string;
    rentals?: RentalData[];
    success?: boolean;
    message?: string;
}
export interface IBookService {
    create(dto: CreateBookDto): Promise<ICreateBookResponse>
    update(dto: UpdateBookDto): Promise<IUpdateBookResponse>
    findBooks(dto: BookListDto): Promise<BookListResponse[]>
    getById(id: string): Promise<BookDetailResponse>
}