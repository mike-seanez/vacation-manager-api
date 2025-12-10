import { Router } from "express";
import { jwtRequired } from "../auth/strategies/jwt.strategy";
import * as WorkPermitController from '../controllers/workPermits.controller';

const workPermitRouter = Router();

const workPermitRoutes = (baseRouter: Router) => {
    baseRouter.use('/workPermit', workPermitRouter);

    // // TODO: add jwt middleware
    workPermitRouter.post("/create", jwtRequired, WorkPermitController.createWorkPermit);
    workPermitRouter.get("/all", jwtRequired, WorkPermitController.getAllWorkPermits);
    workPermitRouter.get("/user", jwtRequired, WorkPermitController.getWorkPermitsByUserId);
    workPermitRouter.get("/user/active", jwtRequired, WorkPermitController.getActiveWorkPermitsByUserId);
    workPermitRouter.get("/user/pending", jwtRequired, WorkPermitController.getPendingWorkPermitsByUserId);
    workPermitRouter.get("/user/approved", jwtRequired, WorkPermitController.getApprovedWorkPermitsByUserId);
    workPermitRouter.get("/user/rejected", jwtRequired, WorkPermitController.getRejectedWorkPermitsByUserId);
    workPermitRouter.put("/update/:id", jwtRequired, WorkPermitController.updateWorkPermit);
    workPermitRouter.delete("/delete/:id", jwtRequired, WorkPermitController.deleteWorkPermit);
    // // TODO: Add middleware for admin permission to accept or reject work permits
    workPermitRouter.put("/accept/:id", jwtRequired, WorkPermitController.acceptWorkPermit);
    workPermitRouter.put("/reject/:id", jwtRequired, WorkPermitController.rejectWorkPermit);
    workPermitRouter.get("/:id", jwtRequired, WorkPermitController.getWorkPermitById);
}


export default workPermitRoutes;
