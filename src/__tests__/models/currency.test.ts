import { Currency } from '../../models/currency';

describe('Currency', () => {
    it('should accept valid currency', () => {
        const currency = new Currency('USD');

        expect(currency.value()).toBe('USD');
    });

    it('should normalize currency to uppercase', () => {
        const currency = new Currency('brl');

        expect(currency.value()).toBe('BRL');
    });

    it('should throw error for invalid currency', () => {
        expect(() => {
            new Currency('INVALID');
        }).toThrow();
    });
});
