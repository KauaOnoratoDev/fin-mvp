import { z } from 'zod';
import { ValidationError } from 'express-error-toolkit';
import { ValidationProviderInterface } from '../interfaces/providers/validation-provider-interface';

export class EmailValidation implements ValidationProviderInterface {
    public validate(email: string): string {
        const validadeEmail = z.email().safeParse(email);

        if (!validadeEmail.success) {
            throw new ValidationError('Email deve ser válido');
        }

        return validadeEmail.data;
    }
}
