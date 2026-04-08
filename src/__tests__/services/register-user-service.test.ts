import { RegisterUserService } from '../../services/register-user-service';
import { UsersRepository } from '../../repositories/users-repository';
import { User } from '../../models/user';

jest.mock('../../models/user');

describe('RegisterUserService', () => {
    let usersRepositoryMock: jest.Mocked<UsersRepository>;
    let service: RegisterUserService;

    beforeEach(() => {
        usersRepositoryMock = {
            register: jest.fn(),
        } as unknown as jest.Mocked<UsersRepository>;

        service = new RegisterUserService(usersRepositoryMock);
    });

    it('deve criar um usuário e chamar o repository', async () => {
        const userDto = {
            name: 'John Doe',
            email: 'john@example.com',
            password: '123456Aa@',
            currency: 'BRL',
        };

        await service.execute(userDto);

        // verifica se criou o User corretamente
        expect(User).toHaveBeenCalledWith(
            userDto.name,
            userDto.email,
            userDto.password,
            userDto.currency,
        );

        // pega a instância criada
        const userInstance = (User as jest.Mock).mock.instances[0];

        // verifica se chamou o repository com o user
        expect(usersRepositoryMock.register).toHaveBeenCalledWith(userInstance);
    });
});
