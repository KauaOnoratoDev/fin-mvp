import { createUserDTO } from '../dto/create-user-dto';
import { UsersRepository } from '../repositories/users-repository';

export class RegisterUserService {
    constructor(private usersRepository: UsersRepository) {}

    public async execute(user: createUserDTO): Promise<void> {
        await this.usersRepository.register(user);
    }
}
