import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { CustomersService } from './customers.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('customers')
@UseGuards(JwtAuthGuard)
export class CustomersController {
    constructor(private readonly customersService: CustomersService) { }

    @Post()
    create(@Request() req, @Body() createCustomerDto: any) {
        return this.customersService.create({
            ...createCustomerDto,
            organization: { connect: { id: req.user.organizationId } },
        });
    }

    @Get()
    findAll(@Request() req) {
        return this.customersService.findAll(req.user.organizationId);
    }

    @Get(':id')
    findOne(@Request() req, @Param('id') id: string) {
        return this.customersService.findOne(id, req.user.organizationId);
    }

    @Patch(':id')
    update(@Request() req, @Param('id') id: string, @Body() updateCustomerDto: any) {
        return this.customersService.update(id, req.user.organizationId, updateCustomerDto);
    }

    @Delete(':id')
    remove(@Request() req, @Param('id') id: string) {
        return this.customersService.remove(id, req.user.organizationId);
    }
}
