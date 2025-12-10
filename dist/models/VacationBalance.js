"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VacationBalance = void 0;
const sequelize_1 = require("sequelize");
const database_1 = __importDefault(require("../config/database"));
const User_1 = require("./User");
class VacationBalance extends sequelize_1.Model {
    id;
    user_id;
    year;
    available_days;
    used_days;
}
exports.VacationBalance = VacationBalance;
VacationBalance.init({
    id: { type: sequelize_1.DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    user_id: { type: sequelize_1.DataTypes.INTEGER, allowNull: false },
    year: { type: sequelize_1.DataTypes.INTEGER, allowNull: false },
    available_days: { type: sequelize_1.DataTypes.INTEGER, allowNull: false },
    used_days: { type: sequelize_1.DataTypes.INTEGER, defaultValue: 0 },
}, { sequelize: database_1.default, tableName: "vacation_balances", timestamps: true, updatedAt: "updated_at" });
VacationBalance.belongsTo(User_1.User, { foreignKey: "user_id" });
User_1.User.hasMany(VacationBalance, { foreignKey: "user_id" });
//# sourceMappingURL=VacationBalance.js.map