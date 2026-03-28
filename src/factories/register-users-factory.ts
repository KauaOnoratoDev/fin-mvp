import { RegisterUserController } from '../controllers/register-user-controller';
import { DrizzleProvider } from '../providers/drizzle-provider';
import { UsersRepository } from '../repositories/users-repository';
import { RegisterUserService } from '../services/register-user-service';

export class RegisterUserControllerFactory {
    public static create() {
        const databaseProvider = new DrizzleProvider();
        const usersRepository = new UsersRepository(databaseProvider);
        const registerUserService = new RegisterUserService(usersRepository);
        const registerUserController = new RegisterUserController(
            registerUserService,
        );

        return registerUserController;
    }
}
