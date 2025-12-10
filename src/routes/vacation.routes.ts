import { Router } from "express";
import * as VacationController from '../controllers/vacation.controller';
import { jwtRequired } from '../auth/strategies/jwt.strategy';

const vacationRouter = Router();

const vacationRoutes = (baseRouter: Router) => {
    baseRouter.use('/vacation', vacationRouter);

    // TODO: add jwt middleware
    vacationRouter.post("/create", jwtRequired, VacationController.createVacation);
    vacationRouter.get("/all", jwtRequired, VacationController.getAllVacations);
    vacationRouter.delete("/delete/:id", jwtRequired, VacationController.deleteVacation);
    vacationRouter.put("/update/:id", jwtRequired, VacationController.updateVacation);

    vacationRouter.get("/balance", jwtRequired, VacationController.getVacationBalance);
    vacationRouter.get("/eligibility", jwtRequired, VacationController.checkVacationElegibility);
     
    // TODO: Add middleware for admin permission to accept or reject vacations
    vacationRouter.get("/:id", jwtRequired, VacationController.getVacationById);
    vacationRouter.get("/user/:id", jwtRequired, VacationController.getVacationsByUserId);
    vacationRouter.get("/user/:id/active", jwtRequired, VacationController.getActiveVacationsByUserId);
    vacationRouter.get("/user/:id/pending", jwtRequired, VacationController.getPendingVacationsByUserId);
    vacationRouter.get("/user/:id/approved", jwtRequired, VacationController.getApprovedVacationsByUserId);
    vacationRouter.get("/user/:id/rejected", jwtRequired, VacationController.getRejectedVacationsByUserId);
    vacationRouter.get("/accept/:id", jwtRequired, VacationController.acceptVacation);
    vacationRouter.get("/reject/:id", jwtRequired, VacationController.rejectVacation);

    vacationRouter.get('/get-pending', jwtRequired, VacationController.getPendingVacations);
}

export default vacationRoutes;
