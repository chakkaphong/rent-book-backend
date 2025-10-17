import { Module } from '@nestjs/common';
import { RentalsService } from './rentals.service';
import { RentalsController } from './rentals.controller';
import { AuthModule } from 'src/auth/auth.module';
import { PrismaService } from 'prisma/prisma.service';
import { BooksModule } from 'src/books/books.module';


@Module({
  controllers: [RentalsController],
  providers: [RentalsService, PrismaService],
  imports: [AuthModule,BooksModule],
})
export class RentalsModule { }
