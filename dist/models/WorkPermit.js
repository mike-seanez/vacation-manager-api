"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkPermit = void 0;
const sequelize_1 = require("sequelize");
const database_1 = __importDefault(require("../config/database"));
const User_1 = require("./User");
class WorkPermit extends sequelize_1.Model {
    id;
    user_id;
    permit_date;
    start_time;
    end_time;
    reason;
    status;
    reviewed_by;
}
exports.WorkPermit = WorkPermit;
WorkPermit.init({
    id: { type: sequelize_1.DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    user_id: { type: sequelize_1.DataTypes.INTEGER, allowNull: false },
    permit_date: { type: sequelize_1.DataTypes.DATE, allowNull: false },
    start_time: { type: sequelize_1.DataTypes.TIME, allowNull: false },
    end_time: { type: sequelize_1.DataTypes.TIME, allowNull: false },
    reason: { type: sequelize_1.DataTypes.TEXT },
    status: { type: sequelize_1.DataTypes.ENUM("pending", "approved", "denied"), defaultValue: "pending" },
    reviewed_by: { type: sequelize_1.DataTypes.INTEGER },
}, { sequelize: database_1.default, tableName: "work_permits", timestamps: true });
WorkPermit.belongsTo(User_1.User, { foreignKey: "user_id" });
WorkPermit.belongsTo(User_1.User, { foreignKey: "reviewed_by", as: "reviewer" });
//# sourceMappingURL=WorkPermit.js.map