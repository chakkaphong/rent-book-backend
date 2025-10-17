import { Controller, Get, Post, Body, Patch, Param, UseGuards } from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto, UpdateBookDto, BookListDto } from './interfaces/books.interface';
import { AdminGuard } from 'src/common/guards/admin.guard';


@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) { }

  @UseGuards(AdminGuard)
  @Post("")
  async create(@Body() dto: CreateBookDto) {
    return this.booksService.create(dto)
  }

  @UseGuards(AdminGuard)
  @Patch("")
  async update(@Body() dto: UpdateBookDto) {
    return this.booksService.update(dto)
  }

  @Post("/search")
  async findBooks(@Body() dto: BookListDto) {
    return this.booksService.findBooks(dto)
  }

  @Get(":id")
  async getById(@Param('id') id: string) {
    return this.booksService.getById(id)
  }
}
