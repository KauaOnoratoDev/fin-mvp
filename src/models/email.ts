import { EmailValidation } from '../providers/email-validation-provider';

export class Email {
    private emailValidation: EmailValidation;

    constructor(private email: string) {
        this.emailValidation = new EmailValidation();
        this.validate(email);
    }

    public value(): string {
        return this.email;
    }

    private validate(email: string): void {
        this.email = this.emailValidation.validate(email);
    }
}
