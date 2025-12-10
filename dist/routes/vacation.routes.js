"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const VacationController = __importStar(require("../controllers/vacation.controller"));
const jwt_strategy_1 = require("../auth/strategies/jwt.strategy");
const vacationRouter = (0, express_1.Router)();
const vacationRoutes = (baseRouter) => {
    baseRouter.use('/vacation', vacationRouter);
    // TODO: add jwt middleware
    vacationRouter.post("/create", jwt_strategy_1.jwtRequired, VacationController.createVacation);
    vacationRouter.get("/all", jwt_strategy_1.jwtRequired, VacationController.getAllVacations);
    vacationRouter.delete("/delete/:id", jwt_strategy_1.jwtRequired, VacationController.deleteVacation);
    vacationRouter.put("/update/:id", jwt_strategy_1.jwtRequired, VacationController.updateVacation);
    vacationRouter.get("/balance", jwt_strategy_1.jwtRequired, VacationController.getVacationBalance);
    vacationRouter.get("/eligibility", jwt_strategy_1.jwtRequired, VacationController.checkVacationElegibility);
    // TODO: Add middleware for admin permission to accept or reject vacations
    vacationRouter.get("/:id", jwt_strategy_1.jwtRequired, VacationController.getVacationById);
    vacationRouter.get("/user/:id", jwt_strategy_1.jwtRequired, VacationController.getVacationsByUserId);
    vacationRouter.get("/user/:id/active", jwt_strategy_1.jwtRequired, VacationController.getActiveVacationsByUserId);
    vacationRouter.get("/user/:id/pending", jwt_strategy_1.jwtRequired, VacationController.getPendingVacationsByUserId);
    vacationRouter.get("/user/:id/approved", jwt_strategy_1.jwtRequired, VacationController.getApprovedVacationsByUserId);
    vacationRouter.get("/user/:id/rejected", jwt_strategy_1.jwtRequired, VacationController.getRejectedVacationsByUserId);
    vacationRouter.get("/accept/:id", jwt_strategy_1.jwtRequired, VacationController.acceptVacation);
    vacationRouter.get("/reject/:id", jwt_strategy_1.jwtRequired, VacationController.rejectVacation);
    vacationRouter.get('/get-pending', jwt_strategy_1.jwtRequired, VacationController.getPendingVacations);
};
exports.default = vacationRoutes;
//# sourceMappingURL=vacation.routes.js.map