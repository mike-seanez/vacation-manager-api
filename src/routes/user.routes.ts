import { Router } from "express";
import * as UserController from '../controllers/user.controller';
import { jwtRequired } from '../auth/strategies/jwt.strategy';

const userRouter = Router();

const userRoutes = (baseRouter: Router) => {
    baseRouter.use('/user', userRouter);

    // TODO: add jwt middleware
    userRouter.post("/register", jwtRequired, UserController.registerUser);
    userRouter.get("/all", jwtRequired, UserController.getAllUsers);
    userRouter.get("/new-this-month", jwtRequired, UserController.newUsersThisMonth);
    userRouter.put("/update/:id", jwtRequired, UserController.updateUser);
    userRouter.delete("/delete/:id", jwtRequired, UserController.deleteUser);
    userRouter.get("/:id", jwtRequired, UserController.getUserById);
}


export default userRoutes;
