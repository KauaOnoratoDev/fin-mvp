import { Currency } from '../models/currency';
import { Email } from '../models/email';
import { Password } from '../models/password';
import { UserName } from '../models/user-name';

export type createUserDTO = {
    name: UserName;
    email: Email;
    password: Password;
    currency: Currency;
};
