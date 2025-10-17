import { Injectable, NotFoundException } from '@nestjs/common';
import {
  CreateBookDto,
  IBookService,
  ICreateBookResponse,
  UpdateBookDto,
  IUpdateBookResponse,
  BookListDto,
  BookListResponse,
  BookDetailResponse,
  RentalData,
} from './interfaces/books.interface';
import { PrismaService } from 'prisma/prisma.service';
import { RentalStatus } from '@prisma/client';


@Injectable()
export class BooksService implements IBookService {

  constructor(
    private prisma: PrismaService,
  ) { }


  // As a user, I can add a new book with details such as title, author, ISBN, publication year, and cover image
  async create(dto: CreateBookDto): Promise<ICreateBookResponse> {
    try {
      const bookResult = await this.prisma.book.create({ data: { ...dto } })
      return {
        id: bookResult.id,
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

  // As a user, I can update the details of an existing book
  async update(dto: UpdateBookDto): Promise<IUpdateBookResponse> {
    try {
      const updatedBook = await this.prisma.book.update({
        where: { id: dto.id },
        data: {
          ...dto,
        },
      });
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

  // As a user, I can view list all books in the library
  // As a user, I can search for a book that I'm looking for
  async findBooks(dto: BookListDto): Promise<BookListResponse[]> {

    const books = await this.prisma.book.findMany({
      where: dto.search
        ? {
          OR: [
            { title: { contains: dto.search, mode: 'insensitive' } },
            { author: { contains: dto.search, mode: 'insensitive' } },
          ],
        }
        : {},
      select: {
        id: true,
        title: true,
        publication: true,
        author: true,
        cover: true,
      },
    });

    return books;
  }

  // As a user, I can view the detailed information of a specific book
  async getById(id: string): Promise<BookDetailResponse> {
    try {
      const book = await this.prisma.book.findUnique({
        where: { id },
        select: {
          id: true,
          title: true,
          author: true,
          publication: true,
          year: true,
          cover: true,
          totalStock: true,
          ISBN: true,
          rentals: {
            where: {
              status: RentalStatus.ONGOING
            },
            select: {
              id: true,
              rentDate: true,
              user: {
                select: { id: true, username: true },
              },
            },
          },
        },
      });
      if (!book) {
        throw new NotFoundException(`Book with id ${id} not found`);
      }

      const rentals: RentalData[] | undefined = book.rentals?.map(r => ({
        id: r.id,
        rentDate: r.rentDate.toISOString(), // แปลง Date -> string
        user: r.user,
      }));

      return {
        id: book.id,
        title: book.title,
        author: book.author,
        publication: book.publication,
        year: book.year,
        cover: book.cover,
        totalStock: book.totalStock,
        ISBN: book.ISBN,
        rentals,
      };

      return
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Something went wrong',
      }
    }
  }
}
