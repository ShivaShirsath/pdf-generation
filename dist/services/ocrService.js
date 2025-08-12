import { createWorker } from 'tesseract.js';
import fs from 'fs';
import path from 'path';
class OCRService {
    worker = null;
    /**
     * Initialize Tesseract worker
     */
    async initializeWorker() {
        if (!this.worker) {
            console.log('🔄 Initializing Tesseract OCR worker...');
            this.worker = await createWorker('eng');
            console.log('✅ Tesseract OCR worker initialized');
        }
        return this.worker;
    }
    /**
     * Extract text from an image file using OCR
     * @param filePath Path to the image file
     * @returns Extracted text as string
     */
    async extractText(filePath) {
        try {
            // Check if file exists
            if (!fs.existsSync(filePath)) {
                throw new Error(`Image file not found: ${filePath}`);
            }
            // Validate file type
            const allowedExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.bmp', '.tiff'];
            const fileExtension = path.extname(filePath).toLowerCase();
            if (!allowedExtensions.includes(fileExtension)) {
                throw new Error(`Unsupported image format: ${fileExtension}. Supported formats: ${allowedExtensions.join(', ')}`);
            }
            // Initialize worker
            const worker = await this.initializeWorker();
            console.log('🔍 Processing image with OCR...');
            // Perform OCR
            const { data: { text, confidence } } = await worker.recognize(filePath);
            if (!text || text.trim().length === 0) {
                throw new Error('No text content detected in image');
            }
            // Clean up the text
            const cleanedText = text
                .replace(/\r\n/g, '\n') // Normalize line breaks
                .replace(/\r/g, '\n') // Convert \r to \n
                .replace(/\n\s*\n/g, '\n\n') // Remove extra empty lines
                .replace(/[ \t]+/g, ' ') // Replace multiple spaces/tabs with single space
                .trim();
            console.log(`✅ OCR completed with ${confidence.toFixed(1)}% confidence`);
            console.log(`📝 Extracted ${cleanedText.length} characters from image`);
            return cleanedText;
        }
        catch (error) {
            console.error('❌ OCR extraction failed:', error);
            throw new Error(`OCR extraction failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
   * Extract text with detailed information
   * @param filePath Path to the image file
   * @returns Detailed OCR results
   */
    async extractTextWithDetails(filePath) {
        try {
            const worker = await this.initializeWorker();
            const { data } = await worker.recognize(filePath);
            return {
                text: data.text.trim(),
                confidence: data.confidence,
                metadata: {
                    language: 'eng'
                }
            };
        }
        catch (error) {
            console.error('❌ Detailed OCR extraction failed:', error);
            throw new Error(`Detailed OCR extraction failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
    /**
     * Cleanup OCR worker resources
     */
    async cleanup() {
        if (this.worker) {
            await this.worker.terminate();
            this.worker = null;
            console.log('🧹 OCR worker cleaned up');
        }
    }
    /**
     * Get supported image formats
     */
    getSupportedFormats() {
        return ['.png', '.jpg', '.jpeg', '.gif', '.bmp', '.tiff'];
    }
}
// Export singleton instance
export const ocrService = new OCRService();
// Cleanup on process exit
process.on('exit', () => {
    ocrService.cleanup().catch(console.error);
});
process.on('SIGINT', () => {
    ocrService.cleanup().then(() => process.exit(0)).catch(console.error);
});
//# sourceMappingURL=ocrService.js.map