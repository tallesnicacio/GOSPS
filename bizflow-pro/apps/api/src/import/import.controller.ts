import { Controller, Post, UseInterceptors, UploadedFile, Body, UseGuards, Request } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ImportService } from './import.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('import')
@UseGuards(AuthGuard('jwt'))
export class ImportController {
    constructor(private readonly importService: ImportService) { }

    @Post('upload')
    @UseInterceptors(FileInterceptor('file'))
    uploadFile(@UploadedFile() file: Express.Multer.File) {
        return this.importService.parseFile(file);
    }

    @Post('process')
    processImport(@Request() req, @Body() data: any) {
        return this.importService.processImport(data, req.user.organizationId);
    }
}
