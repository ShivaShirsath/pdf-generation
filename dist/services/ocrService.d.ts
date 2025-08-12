declare class OCRService {
    private worker;
    /**
     * Initialize Tesseract worker
     */
    private initializeWorker;
    /**
     * Extract text from an image file using OCR
     * @param filePath Path to the image file
     * @returns Extracted text as string
     */
    extractText(filePath: string): Promise<string>;
    /**
   * Extract text with detailed information
   * @param filePath Path to the image file
   * @returns Detailed OCR results
   */
    extractTextWithDetails(filePath: string): Promise<{
        text: string;
        confidence: number;
        metadata: {
            language: string;
        };
    }>;
    /**
     * Cleanup OCR worker resources
     */
    cleanup(): Promise<void>;
    /**
     * Get supported image formats
     */
    getSupportedFormats(): string[];
}
export declare const ocrService: OCRService;
export {};
//# sourceMappingURL=ocrService.d.ts.map