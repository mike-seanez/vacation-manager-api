import { Router } from "express";
import * as LoginController from '../controllers/login.controller';

const loginRouter = Router();

const loginRoutes = (baseRouter: Router) => {
    baseRouter.use('/login', loginRouter);

    loginRouter.get('/secretKey', LoginController.encryptionKey);
    loginRouter.post("/", LoginController.loginUser);
}


export default loginRoutes;
