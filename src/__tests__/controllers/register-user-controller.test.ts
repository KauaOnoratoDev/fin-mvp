import { RegisterUserController } from '../../controllers/register-user-controller';
import { RegisterUserService } from '../../services/register-user-service';
import { Request, Response } from 'express';

describe('RegisterUserController', () => {
    let registerUserService: jest.Mocked<RegisterUserService>;
    let controller: RegisterUserController;

    let req: Partial<Request>;
    let res: Partial<Response>;

    beforeEach(() => {
        registerUserService = {
            execute: jest.fn(),
        } as unknown as jest.Mocked<RegisterUserService>;

        controller = new RegisterUserController(registerUserService);

        req = {
            body: {
                name: 'John Doe',
                email: 'john@example.com',
                password: '123456',
                currency: 'USD',
            },
        };

        res = {
            status: jest.fn().mockReturnThis(),
            send: jest.fn(),
        };
    });

    it('should call registerUserService with correct values', () => {
        controller.handle(req as Request, res as Response);

        expect(registerUserService.execute).toHaveBeenCalledTimes(1);

        const args = registerUserService.execute.mock.calls[0]![0];

        expect(args.name).toBeDefined();
        expect(args.email).toBeDefined();
        expect(args.password).toBeDefined();
        expect(args.currency).toBeDefined();
    });
});
