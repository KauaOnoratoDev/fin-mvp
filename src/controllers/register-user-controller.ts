import { Request, Response } from 'express';
import { RegisterUserService } from '../services/register-user-service';

export class RegisterUserController {
    constructor(private registerUserService: RegisterUserService) {}

    public async handle(req: Request, res: Response): Promise<void> {
        const { name, email, password, currency } = req.body;

        await this.registerUserService.execute({
            name,
            email,
            password,
            currency,
        });
        res.status(201).send();
    }
}
