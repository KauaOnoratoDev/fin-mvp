import { RegisterUserService } from '../../services/register-user-service';
import { UsersRepository } from '../../repositories/users-repository';
import { createUserDTO } from '../../dto/create-user-dto';

describe('RegisterUserService', () => {
    let usersRepository: jest.Mocked<UsersRepository>;
    let service: RegisterUserService;

    beforeEach(() => {
        usersRepository = {
            register: jest.fn(),
        } as unknown as jest.Mocked<UsersRepository>;

        service = new RegisterUserService(usersRepository);
    });

    it('should call usersRepository.register with correct data', () => {
        const user: createUserDTO = {
            name: { value: 'John Doe' } as any,
            email: { value: 'john@example.com' } as any,
            password: { value: '123456' } as any,
            currency: { value: 'USD' } as any,
        };

        service.execute(user);

        expect(usersRepository.register).toHaveBeenCalledTimes(1);
        expect(usersRepository.register).toHaveBeenCalledWith(user);
    });
});
