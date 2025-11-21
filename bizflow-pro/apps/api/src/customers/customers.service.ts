import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CustomersService {
    constructor(private prisma: PrismaService) { }

    async create(data: any) {
        return (this.prisma as any).customer.create({ data });
    }

    async findAll(organizationId: string) {
        return (this.prisma as any).customer.findMany({
            where: { organizationId },
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: string, organizationId: string) {
        return (this.prisma as any).customer.findFirst({
            where: { id, organizationId },
        });
    }

    async update(id: string, organizationId: string, data: any) {
        return (this.prisma as any).customer.updateMany({
            where: { id, organizationId },
            data,
        });
    }

    async remove(id: string, organizationId: string) {
        return (this.prisma as any).customer.deleteMany({
            where: { id, organizationId },
        });
    }
}
