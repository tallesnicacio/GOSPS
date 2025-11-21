import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@repo/database';

@Injectable()
export class InventoryService {
    constructor(private prisma: PrismaService) { }

    async createProduct(data: any, organizationId: string) {
        return (this.prisma as any).product.create({
            data: { ...data, organizationId },
        });
    }

    async findAllProducts(organizationId: string) {
        return (this.prisma as any).product.findMany({
            where: { organizationId },
            include: { bundles: { include: { slabs: true } } },
        });
    }

    async createBundle(data: any, organizationId: string) {
        return (this.prisma as any).bundle.create({
            data: { ...data, organizationId },
        });
    }

    async findAllBundles(organizationId: string) {
        return (this.prisma as any).bundle.findMany({
            where: { organizationId },
            include: { product: true, slabs: true },
        });
    }

    async createSlab(data: any, organizationId: string) {
        return (this.prisma as any).slab.create({
            data: { ...data, organizationId },
        });
    }

    async findAllSlabs(organizationId: string) {
        return (this.prisma as any).slab.findMany({
            where: { organizationId },
            include: { bundle: { include: { product: true } } },
        });
    }

    async getStats(organizationId: string) {
        const products = await (this.prisma as any).product.count({ where: { organizationId } });
        const bundles = await (this.prisma as any).bundle.count({ where: { organizationId } });
        const slabs = await (this.prisma as any).slab.count({ where: { organizationId } });
        return { products, bundles, slabs };
    }

    async getProduct(id: string, organizationId: string) {
        return (this.prisma as any).product.findFirst({
            where: { id, organizationId },
            include: { bundles: { include: { slabs: true } } },
        });
    }
}
