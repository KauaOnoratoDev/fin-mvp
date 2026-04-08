import { User } from '../../models/user';

export interface DatabaseProviderInterface {
    create(user: User): Promise<void>;
}
