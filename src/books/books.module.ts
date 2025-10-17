import { Module } from '@nestjs/common';
import { BooksService } from './books.service';
import { BooksController } from './books.controller';
import { PrismaService } from 'prisma/prisma.service';
import { AuthModule } from '../auth/auth.module';



@Module({
  controllers: [BooksController],
  providers: [BooksService,PrismaService],
  imports: [AuthModule],
  exports: [BooksService]
})
export class BooksModule {}
