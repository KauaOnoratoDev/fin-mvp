import { createUserDTO } from '../../dto/create-user-dto';

export interface DatabaseProviderInterface {
    create(user: createUserDTO): Promise<void>;
}
