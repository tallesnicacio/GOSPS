import { Injectable } from '@nestjs/common';
import PdfPrinter from 'pdfmake';
import { TDocumentDefinitions } from 'pdfmake/interfaces';

@Injectable()
export class PdfService {
    private printer: PdfPrinter;

    constructor() {
        const fonts = {
            Roboto: {
                normal: 'Helvetica',
                bold: 'Helvetica-Bold',
                italics: 'Helvetica-Oblique',
                bolditalics: 'Helvetica-BoldOblique',
            },
        };
        this.printer = new PdfPrinter(fonts);
    }

    generateInvoice(order: any): Promise<Buffer> {
        return new Promise((resolve, reject) => {
            const docDefinition: TDocumentDefinitions = {
                content: [
                    { text: 'INVOICE', style: 'header' },
                    { text: `Order #${order.id.slice(0, 8)}`, style: 'subheader' },
                    { text: `Date: ${new Date(order.createdAt).toLocaleDateString()}`, margin: [0, 0, 0, 20] },
                    {
                        columns: [
                            {
                                width: '*',
                                text: [
                                    { text: 'Bill To:\n', bold: true },
                                    order.customer.name,
                                    '\n',
                                    order.customer.email || '',
                                    '\n',
                                    order.customer.phone || '',
                                ],
                            },
                            {
                                width: '*',
                                text: [
                                    { text: 'From:\n', bold: true },
                                    order.organization.name,
                                    '\n',
                                    // Add organization details if available
                                ],
                                alignment: 'right',
                            },
                        ],
                    },
                    { text: '', margin: [0, 20] },
                    {
                        table: {
                            headerRows: 1,
                            widths: ['*', 'auto', 'auto', 'auto'],
                            body: [
                                [
                                    { text: 'Item', bold: true },
                                    { text: 'Dimensions', bold: true },
                                    { text: 'Area (m²)', bold: true },
                                    { text: 'Price', bold: true },
                                ],
                                ...order.items.map((item) => [
                                    `${item.slab.bundle.product.name} - Block ${item.slab.bundle.blockNumber}`,
                                    `${item.slab.length}x${item.slab.width}x${item.slab.thickness}`,
                                    item.slab.netArea.toFixed(2),
                                    `$${item.price.toFixed(2)}`,
                                ]),
                                [
                                    { text: 'Total', colSpan: 3, bold: true, alignment: 'right' },
                                    {},
                                    {},
                                    { text: `$${order.total.toFixed(2)}`, bold: true },
                                ],
                            ],
                        },
                    },
                ],
                styles: {
                    header: {
                        fontSize: 22,
                        bold: true,
                        margin: [0, 0, 0, 10],
                    },
                    subheader: {
                        fontSize: 16,
                        bold: true,
                        margin: [0, 10, 0, 5],
                    },
                },
                defaultStyle: {
                    font: 'Roboto',
                },
            };

            const pdfDoc = this.printer.createPdfKitDocument(docDefinition);
            const chunks: Buffer[] = [];
            pdfDoc.on('data', (chunk) => chunks.push(chunk));
            pdfDoc.on('end', () => resolve(Buffer.concat(chunks)));
            pdfDoc.on('error', (err) => reject(err));
            pdfDoc.end();
        });
    }
}
