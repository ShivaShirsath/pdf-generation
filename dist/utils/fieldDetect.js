/**
 * Field detection patterns and utilities for document processing
 */
class FieldDetector {
    patterns = {
        // Email patterns
        email: {
            regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g,
            confidence: 0.9
        },
        // Phone number patterns
        phone: {
            regex: /(?:\+?1[-.\s]?)?(?:\([0-9]{3}\)|[0-9]{3})[-.\s]?[0-9]{3}[-.\s]?[0-9]{4}\b/g,
            confidence: 0.8
        },
        // Date patterns
        date: {
            regex: /\b(?:\d{1,2}[-/]\d{1,2}[-/]\d{2,4}|\d{4}[-/]\d{1,2}[-/]\d{1,2}|\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{1,2},?\s+\d{4})\b/g,
            confidence: 0.7
        },
        // Address patterns (basic)
        address: {
            regex: /\b\d+\s+[A-Za-z0-9\s,.-]+(?:Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Drive|Dr|Lane|Ln|Court|Ct|Place|Pl)\b/gi,
            confidence: 0.6
        },
        // Social Security Number
        ssn: {
            regex: /\b\d{3}-\d{2}-\d{4}\b/g,
            confidence: 0.9
        },
        // ZIP codes
        zipCode: {
            regex: /\b\d{5}(?:-\d{4})?\b/g,
            confidence: 0.8
        },
        // Currency amounts
        currency: {
            regex: /\$\s*\d+(?:,\d{3})*(?:\.\d{2})?|\b\d+(?:,\d{3})*\.\d{2}\s*(?:USD|dollars?)\b/gi,
            confidence: 0.7
        },
        // Credit card numbers (basic pattern)
        creditCard: {
            regex: /\b(?:\d{4}[-\s]?){3}\d{4}\b/g,
            confidence: 0.6
        },
        // Names (title + name pattern)
        name: {
            regex: /\b(?:Mr\.|Mrs\.|Ms\.|Dr\.|Prof\.)\s+[A-Z][a-z]+\s+[A-Z][a-z]+\b/g,
            confidence: 0.5
        },
        // Invoice/Document numbers
        invoiceNumber: {
            regex: /\b(?:Invoice|Bill|Receipt|Order)(?:\s+#?|\s*No\.?\s*)\s*([A-Z0-9-]+)\b/gi,
            confidence: 0.8
        },
        // Tax ID/EIN
        taxId: {
            regex: /\b\d{2}-\d{7}\b/g,
            confidence: 0.9
        }
    };
    /**
     * Detect fields in the given text
     */
    detect(text) {
        const fields = [];
        for (const [fieldType, pattern] of Object.entries(this.patterns)) {
            const matches = Array.from(text.matchAll(pattern.regex));
            for (const match of matches) {
                if (match[0] && match.index !== undefined) {
                    // Additional validation for specific field types
                    if (this.isValidField(fieldType, match[0])) {
                        fields.push({
                            type: fieldType,
                            value: match[0].trim(),
                            confidence: pattern.confidence,
                            position: {
                                start: match.index,
                                end: match.index + match[0].length
                            }
                        });
                    }
                }
            }
        }
        // Remove duplicates and sort by confidence
        const uniqueFields = this.removeDuplicates(fields);
        const sortedFields = uniqueFields.sort((a, b) => b.confidence - a.confidence);
        // Generate summary
        const fieldTypes = [...new Set(sortedFields.map(f => f.type))];
        const averageConfidence = sortedFields.length > 0
            ? sortedFields.reduce((sum, f) => sum + f.confidence, 0) / sortedFields.length
            : 0;
        return {
            fields: sortedFields,
            summary: {
                totalFields: sortedFields.length,
                fieldTypes,
                averageConfidence: Math.round(averageConfidence * 100) / 100
            }
        };
    }
    /**
     * Additional validation for specific field types
     */
    isValidField(type, value) {
        switch (type) {
            case 'email':
                return value.includes('@') && value.includes('.');
            case 'phone':
                // Remove non-digits and check if it's a reasonable phone number length
                const digits = value.replace(/\D/g, '');
                return digits.length >= 10 && digits.length <= 15;
            case 'ssn':
                // Basic SSN validation (not starting with 000, 666, or 900+)
                const ssnDigits = value.replace(/\D/g, '');
                const firstThree = parseInt(ssnDigits.substring(0, 3));
                return firstThree !== 0 && firstThree !== 666 && firstThree < 900;
            case 'zipCode':
                const zipDigits = value.replace(/\D/g, '');
                return zipDigits.length === 5 || zipDigits.length === 9;
            case 'creditCard':
                // Basic Luhn algorithm check could be added here
                const ccDigits = value.replace(/\D/g, '');
                return ccDigits.length >= 13 && ccDigits.length <= 19;
            default:
                return true;
        }
    }
    /**
     * Remove duplicate fields based on value and type
     */
    removeDuplicates(fields) {
        const seen = new Set();
        return fields.filter(field => {
            const key = `${field.type}:${field.value.toLowerCase()}`;
            if (seen.has(key)) {
                return false;
            }
            seen.add(key);
            return true;
        });
    }
    /**
     * Get field patterns for debugging/inspection
     */
    getPatterns() {
        return this.patterns;
    }
}
// Create and export singleton instance
const fieldDetector = new FieldDetector();
/**
 * Detect fields in text - main export function
 */
export function detectFields(text) {
    return fieldDetector.detect(text);
}
/**
 * Get available field types
 */
export function getAvailableFieldTypes() {
    return Object.keys(fieldDetector.getPatterns());
}
/**
 * Export the detector instance for advanced usage
 */
export { fieldDetector };
//# sourceMappingURL=fieldDetect.js.map