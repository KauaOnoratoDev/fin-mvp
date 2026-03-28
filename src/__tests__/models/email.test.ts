import { Email } from '../../models/email';

describe('Email', () => {
    it('should create email with valid value', () => {
        const email = new Email('john@example.com');

        expect(email.value()).toBe('john@example.com');
    });

    it('should throw error for invalid email', () => {
        expect(() => {
            new Email('invalid-email');
        }).toThrow();
    });
});
