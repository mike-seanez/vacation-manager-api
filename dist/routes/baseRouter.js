"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const blog_routes_1 = __importDefault(require("./blog.routes"));
const department_routes_1 = __importDefault(require("./department.routes"));
const express_1 = __importDefault(require("express"));
const holiday_routes_1 = __importDefault(require("./holiday.routes"));
const login_routes_1 = __importDefault(require("./login.routes"));
const user_routes_1 = __importDefault(require("./user.routes"));
const vacation_routes_1 = __importDefault(require("./vacation.routes"));
const workPermits_routes_1 = __importDefault(require("./workPermits.routes"));
const baseRouter = express_1.default.Router();
(0, blog_routes_1.default)(baseRouter);
(0, department_routes_1.default)(baseRouter);
(0, holiday_routes_1.default)(baseRouter);
(0, login_routes_1.default)(baseRouter);
(0, user_routes_1.default)(baseRouter);
(0, vacation_routes_1.default)(baseRouter);
(0, workPermits_routes_1.default)(baseRouter);
exports.default = baseRouter;
//# sourceMappingURL=baseRouter.js.map