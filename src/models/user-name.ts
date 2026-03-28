import { NameValidationProvider } from '../providers/name-validation-provider';

export class UserName {
    private nameValidationProvider: NameValidationProvider;

    constructor(private userName: string) {
        this.nameValidationProvider = new NameValidationProvider();
        this.validate(userName);
    }

    public value(): string {
        return this.userName;
    }

    private validate(name: string): void {
        this.userName = this.nameValidationProvider.validate(name);
    }
}
