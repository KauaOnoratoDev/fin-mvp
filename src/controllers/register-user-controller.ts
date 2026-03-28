import { Request, Response } from 'express';
import { RegisterUserService } from '../services/register-user-service';
import { Email } from '../models/email';
import { Password } from '../models/password';
import { Currency } from '../models/currency';
import { UserName } from '../models/user-name';

export class RegisterUserController {
    constructor(private registerUserService: RegisterUserService) {}

    public async handle(req: Request, res: Response): Promise<void> {
        const name = new UserName(req.body.name);
        const email = new Email(req.body.email);
        const password = new Password(req.body.password);
        const currency = new Currency(req.body.currency);

        await this.registerUserService.execute({
            name,
            email,
            password,
            currency,
        });
        res.status(201).send();
    }
}
