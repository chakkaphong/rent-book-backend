import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import {
    BorrowBookDto,
    IRentalService,
    IBoorowBookResponse,
    ReturnBookDto,
    IReturnBookResponse
} from './interfaces/rentals.interface';
import { PrismaService } from 'prisma/prisma.service';
import { BooksService } from 'src/books/books.service';
import { RentalStatus } from '@prisma/client';


@Injectable()
export class RentalsService implements IRentalService {
    constructor(
        private prisma: PrismaService,
        private readonly bookService: BooksService,
    ) { }

    async borrow(dto: BorrowBookDto): Promise<IBoorowBookResponse> {
        try {
            for (const item of dto.books) {
                const book = await this.bookService.getById(item.bookId)
                if (!book) {
                    throw new NotFoundException(`Book not found`);
                }
                if (book.totalStock <= 0) {
                    throw new BadRequestException("Not enough stock")
                }
                const history = await this.prisma.rental.findFirst({
                    where: {
                        bookId: item.bookId,
                        userId: dto.userId,
                        status: RentalStatus.ONGOING,
                    },
                });
                if (history != null) {
                    throw new BadRequestException("Can not Borrow again")
                }

                await this.prisma.rental.create({
                    data: {
                        userId: dto.userId,
                        bookId: item.bookId,
                        status: RentalStatus.ONGOING
                    }
                })

                await this.prisma.book.update({
                    where: { id: item.bookId },
                    data: {
                        totalStock: {
                            decrement: 1
                        }
                    }
                })
            }

            return {
                success: true,
                message: "ok",
            }
        } catch (error) {
            return {
                success: false,
                message: error.message || 'Something went wrong',
            };

        }
    }

    async ReturnBook(dto: ReturnBookDto): Promise<IReturnBookResponse> {
        try {
            for (const item of dto.books) {
                const book = await this.bookService.getById(item.bookId)
                if (!book) {
                    throw new NotFoundException(`Book not found`);
                }

                const rentalDetail = await this.prisma.rental.findFirst({
                    where: {
                        bookId: item.bookId,
                        userId: dto.userId,
                        returnDate: null,
                    },
                });

                if (rentalDetail.status == RentalStatus.ONGOING) {
                    const now = new Date();
                    const rental = await this.prisma.rental.findFirst({
                        where: {
                            bookId: item.bookId,
                            userId: dto.userId,
                            status: RentalStatus.ONGOING,
                        },
                    });

                    if (rental) {
                        await this.prisma.rental.update({
                            where: { id: rental.id },
                            data: {
                                status: RentalStatus.RETURNED,
                                returnDate: now,
                            },
                        });

                        await this.prisma.book.update({
                            where: { id: item.bookId },
                            data: {
                                totalStock: {
                                    increment: 1
                                }
                            }
                        })
                    }
                }
            }
            return {
                success: true,
                message: "ok",
            }
        } catch (error) {
            return {
                success: false,
                message: error.message || 'Something went wrong',
            };

        }
    }
}
