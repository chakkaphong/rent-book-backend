import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { RentalsService } from './rentals.service';
import { AdminGuard } from 'src/common/guards/admin.guard';
import { BorrowBookDto, ReturnBookDto } from './interfaces/rentals.interface';


@Controller('rentals')
export class RentalsController {
  constructor(private readonly rentalsService: RentalsService) { }

  @UseGuards(AdminGuard)
  @Post("")
  async create(@Body() dto: BorrowBookDto) {
    return this.rentalsService.borrow(dto)
  }


  @UseGuards(AdminGuard)
  @Post("/return")
  async returnBook(@Body() dto: ReturnBookDto) {
    console.log(dto)
    return this.rentalsService.ReturnBook(dto)
  }
}
