
import { IsString, IsArray, ArrayMinSize, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class BorrowBookItemDto {
    @IsString()
    bookId: string;
}

export class BorrowBookDto {
    @IsString()
    userId: string;

    @IsArray()
    @ArrayMinSize(1)
    @ValidateNested({ each: true })
    @Type(() => BorrowBookItemDto)
    books: BorrowBookItemDto[];
}

export interface IBoorowBookResponse {
    success?: boolean;
    message?: string;
}

export class ReturnBookDto {
    @IsString()
    userId: string;

    @IsArray()
    @ArrayMinSize(1)
    @ValidateNested({ each: true })
    @Type(() => BorrowBookItemDto)
    books: BorrowBookItemDto[];
}


export interface IReturnBookResponse {
    success?: boolean;
    message?: string;
}


export interface IRentalService {
    borrow(dto: BorrowBookDto): Promise<IBoorowBookResponse>
    ReturnBook(dto: ReturnBookDto): Promise<IReturnBookResponse>
}