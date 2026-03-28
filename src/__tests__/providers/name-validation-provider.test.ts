import { NameValidationProvider } from '../../providers/name-validation-provider';
import { ValidationError } from 'express-error-toolkit';

describe('NameValidationProvider', () => {
    let provider: NameValidationProvider;

    beforeEach(() => {
        provider = new NameValidationProvider();
    });

    it('should accept a valid name', () => {
        const result = provider.validate('John Doe');

        expect(result).toBe('John Doe');
    });

    it('should accept names with accents', () => {
        const result = provider.validate('João Silva');

        expect(result).toBe('João Silva');
    });

    it('should throw error if name is too short', () => {
        expect(() => {
            provider.validate('J');
        }).toThrow(ValidationError);
    });

    it('should throw error if name is too long', () => {
        const longName = 'a'.repeat(101);

        expect(() => {
            provider.validate(longName);
        }).toThrow(Error);
    });

    it('should throw error if name contains invalid characters', () => {
        expect(() => {
            provider.validate('John123');
        }).toThrow(ValidationError);
    });
});
