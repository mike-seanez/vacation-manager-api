"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VacationRequest = void 0;
const sequelize_1 = require("sequelize");
const database_1 = __importDefault(require("../config/database"));
const User_1 = require("./User");
class VacationRequest extends sequelize_1.Model {
    id;
    user_id;
    start_date;
    end_date;
    total_days;
    status;
    reason;
    response;
    reviewed_by;
}
exports.VacationRequest = VacationRequest;
VacationRequest.init({
    id: { type: sequelize_1.DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    user_id: { type: sequelize_1.DataTypes.INTEGER, allowNull: false },
    start_date: { type: sequelize_1.DataTypes.DATE, allowNull: false },
    end_date: { type: sequelize_1.DataTypes.DATE, allowNull: false },
    total_days: { type: sequelize_1.DataTypes.INTEGER, allowNull: false },
    status: { type: sequelize_1.DataTypes.ENUM("pending", "approved", "denied"), defaultValue: "pending" },
    reason: { type: sequelize_1.DataTypes.TEXT },
    response: { type: sequelize_1.DataTypes.TEXT },
    reviewed_by: { type: sequelize_1.DataTypes.INTEGER },
}, { sequelize: database_1.default, tableName: "vacation_requests", timestamps: true });
VacationRequest.belongsTo(User_1.User, { foreignKey: "user_id" });
VacationRequest.belongsTo(User_1.User, { foreignKey: "reviewed_by", as: "reviewer" });
//# sourceMappingURL=VacationRequest.js.map