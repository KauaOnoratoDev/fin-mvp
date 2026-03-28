import 'dotenv/config';
import express from 'express';
import { globalErrorHandler } from 'express-error-toolkit';
import usersRoutes from './routes/users.routes';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(usersRoutes);
app.use(globalErrorHandler);

app.listen(PORT, () => {
    console.log(`Server is listenning in http://localhost:${PORT}`);
});
