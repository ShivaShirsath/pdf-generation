import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { pdfService } from '../services/pdfService.js';
import { ocrService } from '../services/ocrService.js';
import { detectFields } from '../utils/fieldDetect.js';
const router = express.Router();
// Configure multer for file upload
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path.join(process.cwd(), 'uploads');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, `${uniqueSuffix}-${file.originalname}`);
    }
});
const upload = multer({
    storage,
    limits: {
        fileSize: 10 * 1024 * 1024, // 10MB limit
    },
    fileFilter: (req, file, cb) => {
        const allowedTypes = /pdf|png|jpg|jpeg|gif|bmp|tiff/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);
        if (mimetype && extname) {
            return cb(null, true);
        }
        else {
            cb(new Error('Only PDF and image files are allowed'));
        }
    }
});
// Upload and process document
router.post('/upload', upload.single('document'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }
        const filePath = req.file.path;
        const fileExtension = path.extname(req.file.originalname).toLowerCase();
        let extractedText = '';
        // Process based on file type
        if (fileExtension === '.pdf') {
            console.log('Processing PDF file...');
            extractedText = await pdfService.extractText(filePath);
        }
        else {
            console.log('Processing image file with OCR...');
            extractedText = await ocrService.extractText(filePath);
        }
        // Detect fields in the extracted text
        const detectedFields = detectFields(extractedText);
        // Clean up uploaded file
        fs.unlinkSync(filePath);
        // Return results
        res.json({
            success: true,
            filename: req.file.originalname,
            fileType: fileExtension,
            extractedText,
            detectedFields,
            processedAt: new Date().toISOString()
        });
    }
    catch (error) {
        console.error('Upload processing error:', error);
        // Clean up file if it exists
        if (req.file?.path && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        res.status(500).json({
            error: 'Failed to process document',
            message: error instanceof Error ? error.message : 'Unknown error'
        });
    }
});
// Get upload status
router.get('/status', (req, res) => {
    res.json({
        service: 'Document Upload Service',
        status: 'active',
        supportedFormats: ['PDF', 'PNG', 'JPG', 'JPEG', 'GIF', 'BMP', 'TIFF'],
        maxFileSize: '10MB'
    });
});
export default router;
//# sourceMappingURL=upload.js.map