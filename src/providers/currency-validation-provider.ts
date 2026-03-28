import { z } from 'zod';
import { ValidationError } from 'express-error-toolkit';
import { ValidationProviderInterface } from '../interfaces/providers/validation-provider-interface';

export class CurrencyValidationProvider implements ValidationProviderInterface {
    public validate(currency: string): string {
        const currencySchema = z.enum(['BRL', 'USD', 'EUR']);

        const validateCurrency = currencySchema.safeParse(
            currency.toUpperCase(),
        );

        if (!validateCurrency.success) {
            throw new ValidationError('Moeda deve ser válida. [BRL, USD, EUR]');
        }

        return validateCurrency.data;
    }
}
