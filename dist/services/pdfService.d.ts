declare class PDFService {
    /**
     * Extract text content from a PDF file
     * @param filePath Path to the PDF file
     * @returns Extracted text as string
     */
    extractText(filePath: string): Promise<string>;
    /**
     * Get PDF metadata information
     * @param filePath Path to the PDF file
     * @returns PDF metadata
     */
    getMetadata(filePath: string): Promise<{
        pages: number;
        title?: string;
        author?: string;
        subject?: string;
        creator?: string;
        producer?: string;
        creationDate?: Date;
        modificationDate?: Date;
    }>;
}
export declare const pdfService: PDFService;
export {};
//# sourceMappingURL=pdfService.d.ts.map