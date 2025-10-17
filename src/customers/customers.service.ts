import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { ICustomerResponse, ICustomerService } from './interfaces/customers.interface';

@Injectable()
export class CustomersService implements ICustomerService {
    constructor(private prisma: PrismaService) { }

    async findUsers(): Promise<ICustomerResponse[]> {
        try {
            const users = await this.prisma.user.findMany({
                where: { isAdmin: false },
                select: {
                    id: true,
                    username: true,
                }
            })
            return users
        } catch (error) {
        }
    }
}
