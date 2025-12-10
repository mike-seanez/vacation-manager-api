import blogRoutes from './blog.routes';
import departmentRoutes from './department.routes';
import express from 'express';
import holidayRoutes from './holiday.routes';
import loginRoutes from './login.routes';
import userRoutes from './user.routes';
import vacationRoutes from './vacation.routes';
import workPermitRoutes from './workPermits.routes';

const baseRouter = express.Router();

blogRoutes(baseRouter);
departmentRoutes(baseRouter);
holidayRoutes(baseRouter);
loginRoutes(baseRouter);
userRoutes(baseRouter);
vacationRoutes(baseRouter);
workPermitRoutes(baseRouter);


export default baseRouter;
