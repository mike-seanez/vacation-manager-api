import { Router } from "express";
import * as HolidayController from '../controllers/holiday.controller';
import { jwtRequired } from "../auth/strategies/jwt.strategy";

const holidayRouter = Router();

const holidayRoutes = (baseRouter: Router) => {
    baseRouter.use('/holiday', holidayRouter);

    // TODO: add jwt middleware
    holidayRouter.post("/create", jwtRequired, HolidayController.createHoliday);
    holidayRouter.get("/all", jwtRequired, HolidayController.getAllHolidays);
    holidayRouter.delete("/delete/:id", jwtRequired, HolidayController.deleteHoliday);
    holidayRouter.get("/:id", jwtRequired, HolidayController.getHolidayById);
    holidayRouter.put("/update/:id", jwtRequired, HolidayController.updateHoliday);
}


export default holidayRoutes;
