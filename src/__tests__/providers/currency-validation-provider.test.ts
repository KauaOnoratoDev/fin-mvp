import { CurrencyValidationProvider } from '../../providers/currency-validation-provider';
import { ValidationError } from 'express-error-toolkit';

describe('CurrencyValidationProvider', () => {
    let provider: CurrencyValidationProvider;

    beforeEach(() => {
        provider = new CurrencyValidationProvider();
    });

    it('should accept valid currency', () => {
        const result = provider.validate('USD');

        expect(result).toBe('USD');
    });

    it('should normalize currency to uppercase', () => {
        const result = provider.validate('brl');

        expect(result).toBe('BRL');
    });

    it('should throw error for invalid currency', () => {
        expect(() => {
            provider.validate('INVALID');
        }).toThrow(ValidationError);
    });
});
