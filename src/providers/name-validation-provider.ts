import { z } from 'zod';
import { ValidationError } from 'express-error-toolkit';
import { ValidationProviderInterface } from '../interfaces/providers/validation-provider-interface';

export class NameValidationProvider implements ValidationProviderInterface {
    public validate(name: string): string {
        const nameSchema = z
            .string()
            .min(2, 'Nome muito curto')
            .max(100, 'Nome muito longo')
            .regex(/^[A-Za-zÀ-ÿ\s]+$/);

        const result = nameSchema.safeParse(name);

        if (!result.success) {
            throw new ValidationError(result.error.message);
        }

        return result.data;
    }
}
