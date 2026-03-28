import { EmailValidation } from '../../providers/email-validation-provider';
import { ValidationError } from 'express-error-toolkit';

describe('EmailValidation', () => {
    let emailValidation: EmailValidation;

    beforeEach(() => {
        emailValidation = new EmailValidation();
    });

    it('should return the email when it is valid', () => {
        const result = emailValidation.validate('john@example.com');

        expect(result).toBe('john@example.com');
    });

    it('should throw an error when email is invalid', () => {
        expect(() => {
            emailValidation.validate('invalid-email');
        }).toThrow(ValidationError);
    });
});
