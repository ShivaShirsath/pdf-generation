# Document Engine

A TypeScript-based document processing service that extracts text from PDFs and images using OCR, with intelligent field detection capabilities.

## 🏗️ Project Structure

```
document-engine/
│
├── src/
│   ├── server.ts         # Entry point - Express server
│   ├── routes/
│   │   └── upload.ts     # Upload route handler
│   ├── services/
│   │   ├── pdfService.ts # PDF text extraction using pdf-parse
│   │   └── ocrService.ts # Image OCR extraction using tesseract.js
│   └── utils/
│       └── fieldDetect.ts # Field detection logic (email, phone, etc.)
│
├── uploads/              # Temporary uploaded files
├── dist/                 # Compiled TypeScript output
└── node_modules/         # Dependencies
```

## 🚀 Features

- **PDF Text Extraction**: Extract text content from PDF documents
- **Image OCR**: Extract text from images using Tesseract.js
- **Field Detection**: Automatically detect common fields (email, phone, address, etc.)
- **File Upload**: Handle file uploads with validation and size limits
- **TypeScript**: Full TypeScript support with strict type checking
- **Error Handling**: Comprehensive error handling and logging

## 📦 Dependencies

### Core Dependencies
- **express**: Web framework
- **multer**: File upload middleware
- **pdf-parse**: PDF text extraction
- **tesseract.js**: OCR processing for images

### Development Dependencies
- **typescript**: TypeScript compiler
- **ts-node**: TypeScript execution environment
- **nodemon**: Development server with auto-reload
- **@types/**: Type definitions for Node.js, Express, and other packages

## 🛠️ Installation

1. **Clone and navigate to the project:**
   ```bash
   cd document-engine
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Build the project:**
   ```bash
   npm run build
   ```

## 🏃‍♂️ Running the Application

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm run build
npm start
```

The server will start on port 3000 by default.

## 📡 API Endpoints

### Health Check
```
GET /health
```
Returns server status and basic information.

### Upload Document
```
POST /api/upload
```
Upload a PDF or image file for text extraction and field detection.

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Field: `document` (file)

**Supported Formats:**
- PDF: `.pdf`
- Images: `.png`, `.jpg`, `.jpeg`, `.gif`, `.bmp`, `.tiff`

**Response:**
```json
{
  "success": true,
  "filename": "example.pdf",
  "fileType": ".pdf",
  "extractedText": "The full text content...",
  "detectedFields": {
    "fields": [
      {
        "type": "email",
        "value": "example@email.com",
        "confidence": 0.9,
        "position": { "start": 123, "end": 140 }
      }
    ],
    "summary": {
      "totalFields": 5,
      "fieldTypes": ["email", "phone", "date"],
      "averageConfidence": 0.85
    }
  },
  "processedAt": "2024-01-01T12:00:00.000Z"
}
```

### Upload Status
```
GET /api/status
```
Returns service status and supported formats.

## 🔧 Field Detection

The system automatically detects the following field types:

- **Email addresses** (confidence: 0.9)
- **Phone numbers** (confidence: 0.8)
- **Dates** (confidence: 0.7)
- **Addresses** (confidence: 0.6)
- **Social Security Numbers** (confidence: 0.9)
- **ZIP codes** (confidence: 0.8)
- **Currency amounts** (confidence: 0.7)
- **Credit card numbers** (confidence: 0.6)
- **Names with titles** (confidence: 0.5)
- **Invoice/Document numbers** (confidence: 0.8)
- **Tax ID/EIN** (confidence: 0.9)

## 🧪 Testing

### Test with cURL:

**PDF Upload:**
```bash
curl -X POST http://localhost:3000/api/upload \
  -F "document=@/path/to/your/document.pdf"
```

**Image Upload:**
```bash
curl -X POST http://localhost:3000/api/upload \
  -F "document=@/path/to/your/image.png"
```

### Test with Postman:
1. Set method to POST
2. URL: `http://localhost:3000/api/upload`
3. Body type: form-data
4. Key: `document` (file type)
5. Value: Select your PDF or image file

## 📝 Configuration

### File Size Limits
- Maximum file size: 10MB
- Configurable in `src/routes/upload.ts`

### Environment Variables
```bash
PORT=3000  # Server port (default: 3000)
```

## 🐛 Troubleshooting

### Common Issues

1. **"No file uploaded" error:**
   - Ensure the form field name is `document`
   - Check file size is under 10MB

2. **OCR initialization slow:**
   - Tesseract.js downloads models on first use
   - Subsequent requests will be faster

3. **TypeScript compilation errors:**
   - Run `npm run build` to check for type errors
   - Ensure all dependencies are installed

### Logging
The application logs processing steps and errors to the console:
- ✅ Success messages
- 🔄 Processing steps
- ❌ Error messages

## 🔐 Security Considerations

- Files are temporarily stored and automatically cleaned up
- File type validation prevents malicious uploads
- Size limits prevent abuse
- Uploaded files are deleted after processing

## 📊 Performance

- PDF processing: ~100-500ms per document
- OCR processing: ~2-10s per image (depends on image complexity)
- Memory usage scales with file size and complexity

## 🛣️ Roadmap

- [ ] Add support for Word documents (.docx)
- [ ] Implement batch processing
- [ ] Add Redis caching for processed results
- [ ] Add webhook notifications
- [ ] Implement rate limiting
- [ ] Add more field detection patterns
- [ ] Support for multiple languages in OCR 