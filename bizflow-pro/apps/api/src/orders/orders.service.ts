import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OrdersService {
    constructor(private prisma: PrismaService) { }

    async create(data: any, organizationId: string) {
        const { customerId, items } = data; // items: [{ slabId, price }]

        // Calculate total
        const total = items.reduce((sum, item) => sum + item.price, 0);

        return (this.prisma as any).$transaction(async (prisma) => {
            // 1. Create Order
            const order = await prisma.order.create({
                data: {
                    customerId,
                    total,
                    organizationId,
                    status: 'PENDING',
                    items: {
                        create: items.map((item) => ({
                            slabId: item.slabId,
                            price: item.price,
                        })),
                    },
                },
                include: { items: true },
            });

            // 2. Update Slabs status to RESERVED
            for (const item of items) {
                await prisma.slab.update({
                    where: { id: item.slabId },
                    data: { status: 'RESERVED' },
                });
            }

            return order;
        });
    }

    async findAll(organizationId: string) {
        return (this.prisma as any).order.findMany({
            where: { organizationId },
            include: { customer: true, items: { include: { slab: { include: { bundle: { include: { product: true } } } } } } },
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: string, organizationId: string) {
        return (this.prisma as any).order.findFirst({
            where: { id, organizationId },
            include: {
                customer: true,
                organization: true,
                items: { include: { slab: { include: { bundle: { include: { product: true } } } } } }
            },
        });
    }
}
