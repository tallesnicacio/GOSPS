import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { InventoryModule } from './inventory/inventory.module';
import { ImportModule } from './import/import.module';
import { CustomersModule } from './customers/customers.module';
import { OrdersModule } from './orders/orders.module';
import { PdfModule } from './pdf/pdf.module';

@Module({
  imports: [
    PrismaModule,
    UsersModule,
    AuthModule,
    InventoryModule,
    ImportModule,
    CustomersModule,
    OrdersModule,
    PdfModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
