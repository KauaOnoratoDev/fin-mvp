import express from 'express';
import { RegisterUserControllerFactory } from '../factories/register-users-factory';

const usersRoutes = express.Router();

const registerUserController = RegisterUserControllerFactory.create();

usersRoutes.post('/register', (req, res) =>
    registerUserController.handle(req, res),
);

export default usersRoutes;
