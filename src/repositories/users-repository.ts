import { DatabaseProviderInterface } from '../interfaces/providers/database-provider-interface';
import { User } from '../models/user';

export class UsersRepository {
    constructor(private db: DatabaseProviderInterface) {}
    public async register(user: User): Promise<void> {
        await this.db.create(user);
    }
}
