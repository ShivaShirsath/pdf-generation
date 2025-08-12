/**
 * Field detection patterns and utilities for document processing
 */
export interface DetectedField {
    type: string;
    value: string;
    confidence: number;
    position?: {
        start: number;
        end: number;
    };
}
export interface FieldDetectionResult {
    fields: DetectedField[];
    summary: {
        totalFields: number;
        fieldTypes: string[];
        averageConfidence: number;
    };
}
declare class FieldDetector {
    private patterns;
    /**
     * Detect fields in the given text
     */
    detect(text: string): FieldDetectionResult;
    /**
     * Additional validation for specific field types
     */
    private isValidField;
    /**
     * Remove duplicate fields based on value and type
     */
    private removeDuplicates;
    /**
     * Get field patterns for debugging/inspection
     */
    getPatterns(): Record<string, {
        regex: RegExp;
        confidence: number;
    }>;
}
declare const fieldDetector: FieldDetector;
/**
 * Detect fields in text - main export function
 */
export declare function detectFields(text: string): FieldDetectionResult;
/**
 * Get available field types
 */
export declare function getAvailableFieldTypes(): string[];
/**
 * Export the detector instance for advanced usage
 */
export { fieldDetector };
//# sourceMappingURL=fieldDetect.d.ts.map