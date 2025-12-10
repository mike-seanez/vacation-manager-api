import { Router } from "express";
import * as DepartmentController from '../controllers/department.controller';

const departmentRouter = Router();

const departmentRoutes = (baseRouter: Router) => {
    baseRouter.use('/department', departmentRouter);

    // TODO: add jwt middleware
    departmentRouter.post("/create", DepartmentController.createDepartment);
    departmentRouter.get("/all", DepartmentController.getAllDepartments);
    departmentRouter.delete("/delete/:id", DepartmentController.deleteDepartment);
}


export default departmentRoutes;
