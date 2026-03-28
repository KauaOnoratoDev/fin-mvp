import { createUserDTO } from '../dto/create-user-dto';
import { DatabaseProviderInterface } from '../interfaces/providers/database-provider-interface';

export class UsersRepository {
    constructor(private db: DatabaseProviderInterface) {}
    public async register(user: createUserDTO): Promise<void> {
        await this.db.create(user);
    }
}
