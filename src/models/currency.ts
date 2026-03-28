import { CurrencyValidationProvider } from '../providers/currency-validation-provider';

export class Currency {
    private currencyValidationProvider: CurrencyValidationProvider;

    constructor(private currency: string) {
        this.currencyValidationProvider = new CurrencyValidationProvider();
        this.validate(currency);
    }

    public value(): string {
        return this.currency;
    }

    private validate(currency: string) {
        this.currency = this.currencyValidationProvider.validate(currency);
    }
}
