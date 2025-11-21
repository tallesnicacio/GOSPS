import { Module } from '@nestjs/common';
import { ImportService } from './import.service';
import { ImportController } from './import.controller';
import { InventoryModule } from '../inventory/inventory.module';

@Module({
    imports: [InventoryModule],
    providers: [ImportService],
    controllers: [ImportController],
})
export class ImportModule { }
