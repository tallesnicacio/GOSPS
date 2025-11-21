import { Controller, Get, Post, Body, Param, UseGuards, Request, Res } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PdfService } from '../pdf/pdf.service';
import type { Response } from 'express';

@Controller('orders')
@UseGuards(JwtAuthGuard)
export class OrdersController {
    constructor(
        private readonly ordersService: OrdersService,
        private readonly pdfService: PdfService,
    ) { }

    @Post()
    create(@Request() req, @Body() createOrderDto: any) {
        return this.ordersService.create(createOrderDto, req.user.organizationId);
    }

    @Get()
    findAll(@Request() req) {
        return this.ordersService.findAll(req.user.organizationId);
    }

    @Get(':id')
    findOne(@Request() req, @Param('id') id: string) {
        return this.ordersService.findOne(id, req.user.organizationId);
    }

    @Get(':id/invoice')
    async downloadInvoice(@Request() req, @Param('id') id: string, @Res() res: Response) {
        const order = await this.ordersService.findOne(id, req.user.organizationId);
        if (!order) {
            return res.status(404).send('Order not found');
        }

        const pdfBuffer = await this.pdfService.generateInvoice(order);
        res.set({
            'Content-Type': 'application/pdf',
            'Content-Disposition': `attachment; filename=invoice-${order.id.slice(0, 8)}.pdf`,
            'Content-Length': pdfBuffer.length,
        });
        res.end(pdfBuffer);
    }
}
