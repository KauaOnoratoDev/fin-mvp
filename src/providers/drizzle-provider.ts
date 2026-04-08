import { db } from '../database';
import { users } from '../database/schemas/users';
import { DatabaseProviderInterface } from '../interfaces/providers/database-provider-interface';
import { User } from '../models/user';
import { HashProvider } from './hash-provider';

export class DrizzleProvider implements DatabaseProviderInterface {
    private hashProvider: HashProvider;

    constructor() {
        this.hashProvider = new HashProvider();
    }
    async create(user: User): Promise<void> {
        const id = user.id;
        const name = user.name.value();
        const email = user.email.value();
        const password_hash = await this.hashProvider.hash(
            user.password.value(),
        );
        const currency = user.currency.value();
        const created_at = new Date();

        await db.insert(users).values({
            id,
            name,
            email,
            password_hash,
            currency,
            created_at,
        });
    }
}
