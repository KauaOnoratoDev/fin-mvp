import { z } from 'zod';
import { ValidationError } from 'express-error-toolkit';
import { ValidationProviderInterface } from '../interfaces/providers/validation-provider-interface';

export class EmailValidation implements ValidationProviderInterface {
    public validate(email: string): string {
        const result = z.email().safeParse(email);

        if (!result.success) {
            throw new ValidationError(result.error.message);
        }

        return result.data;
    }
}
