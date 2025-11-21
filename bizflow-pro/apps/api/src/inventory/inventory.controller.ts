import { Controller, Get, Post, Body, UseGuards, Request, Param } from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('inventory')
@UseGuards(JwtAuthGuard)
export class InventoryController {
    constructor(private readonly inventoryService: InventoryService) { }

    @Post('products')
    createProduct(@Request() req, @Body() createProductDto: any) {
        return this.inventoryService.createProduct(createProductDto, req.user.organizationId);
    }

    @Get('products')
    findAllProducts(@Request() req) {
        return this.inventoryService.findAllProducts(req.user.organizationId);
    }

    @Post('bundles')
    createBundle(@Request() req, @Body() createBundleDto: any) {
        return this.inventoryService.createBundle(createBundleDto, req.user.organizationId);
    }

    @Get('bundles')
    findAllBundles(@Request() req) {
        return this.inventoryService.findAllBundles(req.user.organizationId);
    }

    @Post('slabs')
    createSlab(@Request() req, @Body() createSlabDto: any) {
        return this.inventoryService.createSlab(createSlabDto, req.user.organizationId);
    }

    @Get('slabs')
    findAllSlabs(@Request() req) {
        return this.inventoryService.findAllSlabs(req.user.organizationId);
    }

    @Get('stats')
    getStats(@Request() req) {
        return this.inventoryService.getStats(req.user.organizationId);
    }

    @Get('products/:id')
    getProduct(@Request() req, @Param('id') id: string) {
        return this.inventoryService.getProduct(id, req.user.organizationId);
    }
}
