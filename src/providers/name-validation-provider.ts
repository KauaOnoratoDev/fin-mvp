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

        const validateName = nameSchema.safeParse(name);

        if (!validateName.success) {
            throw new ValidationError(
                'Nome deve conter apenas letras e espaços',
            );
        }

        return validateName.data;
    }
}
