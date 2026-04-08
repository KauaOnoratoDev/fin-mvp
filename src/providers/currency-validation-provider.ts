import { z } from 'zod';
import { ValidationError } from 'express-error-toolkit';
import { ValidationProviderInterface } from '../interfaces/providers/validation-provider-interface';

export class CurrencyValidationProvider implements ValidationProviderInterface {
    public validate(currency: string): string {
        const currencySchema = z.enum(['BRL', 'USD', 'EUR']);

        const result = currencySchema.safeParse(currency.toUpperCase());

        if (!result.success) {
            throw new ValidationError(result.error.message);
        }

        return result.data;
    }
}
