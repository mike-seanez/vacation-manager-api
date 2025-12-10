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
const jwt_strategy_1 = require("../auth/strategies/jwt.strategy");
const WorkPermitController = __importStar(require("../controllers/workPermits.controller"));
const workPermitRouter = (0, express_1.Router)();
const workPermitRoutes = (baseRouter) => {
    baseRouter.use('/workPermit', workPermitRouter);
    // // TODO: add jwt middleware
    workPermitRouter.post("/create", jwt_strategy_1.jwtRequired, WorkPermitController.createWorkPermit);
    workPermitRouter.get("/all", jwt_strategy_1.jwtRequired, WorkPermitController.getAllWorkPermits);
    workPermitRouter.get("/user", jwt_strategy_1.jwtRequired, WorkPermitController.getWorkPermitsByUserId);
    workPermitRouter.get("/user/active", jwt_strategy_1.jwtRequired, WorkPermitController.getActiveWorkPermitsByUserId);
    workPermitRouter.get("/user/pending", jwt_strategy_1.jwtRequired, WorkPermitController.getPendingWorkPermitsByUserId);
    workPermitRouter.get("/user/approved", jwt_strategy_1.jwtRequired, WorkPermitController.getApprovedWorkPermitsByUserId);
    workPermitRouter.get("/user/rejected", jwt_strategy_1.jwtRequired, WorkPermitController.getRejectedWorkPermitsByUserId);
    workPermitRouter.put("/update/:id", jwt_strategy_1.jwtRequired, WorkPermitController.updateWorkPermit);
    workPermitRouter.delete("/delete/:id", jwt_strategy_1.jwtRequired, WorkPermitController.deleteWorkPermit);
    // // TODO: Add middleware for admin permission to accept or reject work permits
    workPermitRouter.put("/accept/:id", jwt_strategy_1.jwtRequired, WorkPermitController.acceptWorkPermit);
    workPermitRouter.put("/reject/:id", jwt_strategy_1.jwtRequired, WorkPermitController.rejectWorkPermit);
    workPermitRouter.get("/:id", jwt_strategy_1.jwtRequired, WorkPermitController.getWorkPermitById);
};
exports.default = workPermitRoutes;
//# sourceMappingURL=workPermits.routes.js.map