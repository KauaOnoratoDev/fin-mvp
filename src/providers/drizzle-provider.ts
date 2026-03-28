import { db } from '../database';
import { users } from '../database/schemas/users';
import { createUserDTO } from '../dto/create-user-dto';
import { DatabaseProviderInterface } from '../interfaces/providers/database-provider-interface';
import { UuidProvider } from './uuid-provider';

export class DrizzleProvider implements DatabaseProviderInterface {
    private uuidProvider: UuidProvider;

    constructor() {
        this.uuidProvider = new UuidProvider();
    }
    async create(userData: createUserDTO): Promise<void> {
        const id = this.uuidProvider.generate();
        const name = userData.name.value();
        const email = userData.email.value();
        const hash_password = await userData.password.value();
        const currency = userData.currency.value();

        await db.insert(users).values({
            id,
            name,
            email,
            hash_password,
            currency,
        });
    }
}
