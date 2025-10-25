
import { ColumnMetadata } from "../../../data/models/step2.models";
import { StructureValidationException } from "../errors/StructureValidationException";
import { ColumnType } from "../../../data/models/step2.models";
import { toRegExpString } from "../validateExcelUtils";

export class ColumnValidator {
    static GLOBAL_DATE_PATTERN = /^\d{1,2}-\d{1,2}-\d{4}$/; // DD-MM-YYYY
    static GLOBAL_DATE_FORMAT = 'DD-MM-YYYY'; // for display/reference

    constructor(private readonly column: ColumnMetadata) {
        if (column.pattern){
            column.pattern = toRegExpString(column.pattern) ;
        }
        
    }

    validateValue(value: any, rowIndex?: number): void {
        const { name, type, required, allowedValues, pattern, min, max } = this.column;
        const isEmpty = value === null || value === undefined || value === '';

        // 1️⃣ Required check
        if (required && isEmpty) {
            throw new StructureValidationException({
                message: `Required column '${name}' is empty.`,
                columnName: name,
                invalidValue: value,
                rowIndex,
                reason: 'Missing required value.',
                expected: `Non-empty value of type ${type}.`,
                suggestion: 'Fill the cell with a valid value.',
            });
        }

        // Skip optional empty
        if (!required && isEmpty) return;

        // 2️⃣ Allowed values
        if (allowedValues && !allowedValues.includes(value)) {
            throw new StructureValidationException({
                message: `Value not allowed for column '${name}'.`,
                columnName: name,
                invalidValue: value,
                rowIndex,
                reason: 'Value is not one of the allowed options.',
                expected: `One of: ${allowedValues.join(', ')}`,
                suggestion: 'Choose a value from the allowed list.',
            });
        }

        // 3️⃣ Type-based validation
        switch (type) {
        case ColumnType.STRING:
            this.validateString(value, rowIndex);
            break;
        case ColumnType.INTEGER:
            this.validateInt(value, rowIndex);
            break;
        case ColumnType.FLOAT:
            this.validateFloat(value, rowIndex);
            break;
        case ColumnType.BOOLEAN:
            this.validateBoolean(value, rowIndex);
            break;
        case ColumnType.DATE:
            this.validateDate(value, rowIndex);
            break;
        default:
            throw new StructureValidationException({
                message: `Unknown column type '${type}'.`,
                columnName: name,
                invalidValue: value,
                rowIndex,
                reason: 'Type not recognized.',
                expected: 'string | integer | float | boolean | date',
                suggestion: 'Fix the column configuration.',
            });
        }
    }



    // STRING
    private validateString(value: any, rowIndex?: number): void {
        if (typeof value !== 'string') {
            throw new StructureValidationException({
                message: `Type mismatch: expected STRING.`,
                columnName: this.column.name,
                invalidValue: value,
                rowIndex,
                reason: 'Value is not a string.',
                expected: 'String value.',
                suggestion: 'Convert the cell to text.',
            });
        }

        if (this.column.pattern && !new RegExp(this.column.pattern).test(value)) {
            throw new StructureValidationException({
                message: `String does not match required pattern.`,
                columnName: this.column.name,
                invalidValue: value,
                rowIndex,
                reason: 'Regex mismatch.',
                expected: `Pattern: ${this.column.pattern}`,
                suggestion: 'Ensure it matches the expected format.',
            });
        }
    }


    // INTEGER
    private validateInt(value: any, rowIndex?: number): void {
        const num = Number(value);
        if (!Number.isInteger(num)) {
            throw new StructureValidationException({
                message: `Type mismatch: expected INTEGER.`,
                columnName: this.column.name,
                invalidValue: value,
                rowIndex,
                reason: 'Value is not an integer.',
                expected: 'Integer value (no decimals).',
                suggestion: 'Remove decimals or convert properly.',
            });
        }
        this.validateRange(num, rowIndex);
    }

    // FLOAT
    private validateFloat(value: any, rowIndex?: number): void {
        const num = Number(value);
        if (isNaN(num)) {
            throw new StructureValidationException({
                message: `Type mismatch: expected FLOAT.`,
                columnName: this.column.name,
                invalidValue: value,
                rowIndex,
                reason: 'Value is not numeric.',
                expected: 'Numeric (float or integer).',
                suggestion: 'Remove non-numeric characters.',
            });
        }
        this.validateRange(num, rowIndex);
    }


    // DATE
    private validateDate(value: any, rowIndex?: number): void {
        if (typeof value !== 'string' || this.column.pattern && new RegExp(this.column.pattern).test(value) === false) {
            throw new StructureValidationException({
                message: `Invalid date format.`,
                columnName: this.column.name,
                invalidValue: value,
                rowIndex,
                reason: 'Date string does not match expected pattern.',
                expected: `Format: ${this.column.dateFormat}`,
                suggestion: `Use format 'DD-MM-YYYY'.`,
            });
        }
    }

    // BOOLEAN
    private validateBoolean(value: any, rowIndex?: number): void {
        if (typeof value !== 'boolean') {
            throw new StructureValidationException({
                message: `Type mismatch: expected BOOLEAN.`,
                columnName: this.column.name,
                invalidValue: value,
                rowIndex,
                reason: 'Value is not boolean-like.',
                expected: 'Boolean (true/false, 1/0).',
                suggestion: 'Use TRUE/FALSE or 1/0.',
            });
        }
    }


    // RNAGE CHECK for numeric types
    private validateRange(num: number, rowIndex?: number): void {
        const { min, max, name } = this.column;

        if (min !== null  && num < min) {
            throw new StructureValidationException({
                message: `Value below minimum.`,
                columnName: name,
                invalidValue: num,
                rowIndex,
                reason: 'Value smaller than minimum.',
                expected: `>= ${min}`,
                suggestion: `Use a value >= ${min}.`,
            });
        }
        if (max !== null  && num > max) {
            throw new StructureValidationException({
                message: `Value above maximum.`,
                columnName: name,
                invalidValue: num,
                rowIndex,
                reason: 'Value exceeds maximum.',
                expected: `<= ${max}`,
                suggestion: `Use a value <= ${max}.`,
            });
        }
    }




    /**
     * 
     * @throws StructureValidationException
     */
    validateColumn(values: any[]): void {
        const { mustBeUniform, mustBeUnique, name } = this.column;

        if (mustBeUniform) {
            const unique = new Set(values);
            if (unique.size > 1) {
                throw new StructureValidationException({
                    message: `Column '${name}' must be uniform but contains multiple distinct values.`,
                    columnName: name,
                    invalidValue: [...unique].join(', '),
                    reason: 'Values are not identical.',
                    expected: 'All rows have same value.',
                    suggestion: 'Ensure uniformity.',
                });
            }
        }

        if (mustBeUnique) {
            const duplicates = values.filter((v, i, arr) => arr.indexOf(v) !== i);
            if (duplicates.length > 0) {
                throw new StructureValidationException({
                    message: `Column '${name}' must have unique values but contains duplicates.`,
                    columnName: name,
                    invalidValue: duplicates.join(', '),
                    reason: 'Duplicate values found.',
                    expected: 'All values unique.',
                    suggestion: 'Ensure distinct entries.',
                });
            }
        }

        // Validate each value
        values.forEach((v, i) => this.validateValue(v, i + 1));
    }

}