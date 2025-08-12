import fs from 'fs';
import { createRequire } from 'module';

// Use CommonJS require to avoid ESM initialization issues
const require = createRequire(import.meta.url);

function getPdfParse() {
  try {
    return require('pdf-parse');
  } catch (error) {
    console.error('Failed to load pdf-parse module:', error);
    throw new Error('PDF processing library unavailable');
  }
}

class PDFService {
  /**
   * Extract text content from a PDF file
   * @param filePath Path to the PDF file
   * @returns Extracted text as string
   */
  async extractText(filePath: string): Promise<string> {
    try {
      // Check if file exists
      if (!fs.existsSync(filePath)) {
        throw new Error(`PDF file not found: ${filePath}`);
      }

      // Read the PDF file
      const pdfBuffer = fs.readFileSync(filePath);

      // Parse PDF and extract text
      const pdfParse = getPdfParse();
      const data = await pdfParse(pdfBuffer);

      if (!data.text || data.text.trim().length === 0) {
        throw new Error('No text content found in PDF');
      }

      // Clean up the text (remove extra whitespace, normalize line breaks)
      const cleanedText = data.text
        .replace(/\r\n/g, '\n')          // Normalize line breaks
        .replace(/\r/g, '\n')            // Convert \r to \n
        .replace(/\n\s*\n/g, '\n\n')     // Remove extra empty lines
        .replace(/[ \t]+/g, ' ')         // Replace multiple spaces/tabs with single space
        .trim();

      console.log(`✅ Successfully extracted ${cleanedText.length} characters from PDF`);
      console.log(`📄 PDF Info: ${data.numpages} pages, Title: "${data.info?.Title || 'N/A'}"`);

      return cleanedText;

    } catch (error) {
      console.error('❌ PDF extraction failed:', error);
      throw new Error(`PDF extraction failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Get PDF metadata information
   * @param filePath Path to the PDF file
   * @returns PDF metadata
   */
  async getMetadata(filePath: string): Promise<{
    pages: number;
    title?: string;
    author?: string;
    subject?: string;
    creator?: string;
    producer?: string;
    creationDate?: Date;
    modificationDate?: Date;
  }> {
    try {
      const pdfBuffer = fs.readFileSync(filePath);
      const pdfParse = getPdfParse();
      const data = await pdfParse(pdfBuffer);

      return {
        pages: data.numpages,
        title: data.info?.Title,
        author: data.info?.Author,
        subject: data.info?.Subject,
        creator: data.info?.Creator,
        producer: data.info?.Producer,
        creationDate: data.info?.CreationDate,
        modificationDate: data.info?.ModDate,
      };
    } catch (error) {
      console.error('❌ PDF metadata extraction failed:', error);
      throw new Error(`PDF metadata extraction failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

// Export singleton instance
export const pdfService = new PDFService(); 