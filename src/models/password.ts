import { PasswordValidationProvider } from '../providers/password-validation-provider';

export class Password {
    private passwordValidationProvider: PasswordValidationProvider;

    constructor(private password: string) {
        this.passwordValidationProvider = new PasswordValidationProvider();
        this.validate(password);
    }

    public value(): string {
        return this.password;
    }

    private validate(password: string) {
        this.password = this.passwordValidationProvider.validate(password);
    }
}
