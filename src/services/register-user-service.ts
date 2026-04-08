import { createUserDTO } from '../dto/create-user-dto';
import { User } from '../models/user';
import { UsersRepository } from '../repositories/users-repository';

export class RegisterUserService {
    constructor(private usersRepository: UsersRepository) {}

    public async execute(userDto: createUserDTO): Promise<void> {
        const user = new User(
            userDto.name,
            userDto.email,
            userDto.password,
            userDto.currency,
        );

        await this.usersRepository.register(user);
    }
}
