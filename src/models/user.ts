import { UuidProvider } from '../providers/uuid-provider';
import { Currency } from './currency';
import { Email } from './email';
import { Password } from './password';
import { UserName } from './user-name';

export class User {
    id: string;
    name: UserName;
    email: Email;
    password: Password;
    currency: Currency;
    created_at?: Date;

    constructor(
        name: string,
        email: string,
        password: string,
        currency: string,
        created_at?: Date,
    ) {
        this.id = new UuidProvider().generate();
        this.name = new UserName(name);
        this.email = new Email(email);
        this.password = new Password(password);
        this.currency = new Currency(currency);
        this.created_at = created_at ?? new Date();
    }
}
