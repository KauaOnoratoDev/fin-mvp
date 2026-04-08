import { z } from 'zod';
import { ValidationProviderInterface } from '../interfaces/providers/validation-provider-interface';
import { ValidationError } from 'express-error-toolkit';

export class PasswordValidationProvider implements ValidationProviderInterface {
    public validate(password: string): string {
        const schema = z
            .string()
            .min(8, 'A senha deve ter no mínimo 8 caracteres')
            .max(100, 'A senha deve ter no máximo 100 caracteres')
            .regex(/[A-Z]/, 'Deve conter pelo menos uma letra maiúscula')
            .regex(/[a-z]/, 'Deve conter pelo menos uma letra minúscula')
            .regex(/[0-9]/, 'Deve conter pelo menos um número')
            .regex(
                /[^A-Za-z0-9]/,
                'Deve conter pelo menos um caractere especial',
            );

        const result = schema.safeParse(password);

        if (!result.success) {
            throw new ValidationError(result.error.message);
        }

        return result.data;
    }
}
