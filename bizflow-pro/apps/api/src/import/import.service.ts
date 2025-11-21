import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as xlsx from 'xlsx';
import { InventoryService } from '../inventory/inventory.service';

@Injectable()
export class ImportService {
    constructor(
        private prisma: PrismaService,
        private inventoryService: InventoryService,
    ) { }

    async parseFile(file: Express.Multer.File) {
        if (!file) {
            throw new BadRequestException('No file uploaded');
        }

        const workbook = xlsx.read(file.buffer, { type: 'buffer' });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const data = xlsx.utils.sheet_to_json(sheet, { header: 1 });

        if (data.length === 0) {
            throw new BadRequestException('Empty sheet');
        }

        const headers = data[0] as string[];
        const rows = data.slice(1);

        // Return preview
        return {
            headers,
            preview: rows.slice(0, 5),
            totalRows: rows.length,
            tempId: Date.now().toString(), // In a real app, store file temporarily
            fileBuffer: file.buffer.toString('base64'), // Simple way to pass data for this demo
        };
    }

    async processImport(data: any, organizationId: string) {
        const { fileBuffer, mapping } = data;
        const buffer = Buffer.from(fileBuffer, 'base64');
        const workbook = xlsx.read(buffer, { type: 'buffer' });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const rows = xlsx.utils.sheet_to_json(sheet) as any[];

        const results = {
            success: 0,
            errors: 0,
            details: [] as any[],
        };

        for (const row of rows) {
            try {
                // 1. Create or Find Product
                const productName = row[mapping.productName];
                if (!productName) continue;

                let product = await (this.prisma as any).product.findFirst({
                    where: { name: productName, organizationId },
                });

                if (!product) {
                    product = await this.inventoryService.createProduct({
                        name: productName,
                        materialType: productName,
                    }, organizationId);
                }

                // 2. Create Bundle
                const blockNumber = row[mapping.blockNumber];
                let bundle = await (this.prisma as any).bundle.findFirst({
                    where: { blockNumber: String(blockNumber), productId: product.id, organizationId }
                });

                if (!bundle) {
                    bundle = await this.inventoryService.createBundle({
                        blockNumber: blockNumber ? String(blockNumber) : 'Unbundled',
                        productId: product.id,
                    }, organizationId);
                }

                // 3. Create Slab
                await this.inventoryService.createSlab({
                    bundleId: bundle.id,
                    length: parseFloat(row[mapping.length]) || 0,
                    width: parseFloat(row[mapping.width]) || 0,
                    thickness: parseFloat(row[mapping.thickness]) || 0,
                    netArea: parseFloat(row[mapping.netArea]) || 0,
                    grossArea: parseFloat(row[mapping.grossArea]) || 0,
                }, organizationId);

                results.success++;
            } catch (error: any) {
                results.errors++;
                results.details.push({ row, error: error.message });
            }
        }

        return results;
    }
}
