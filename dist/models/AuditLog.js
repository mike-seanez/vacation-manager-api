"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditLog = void 0;
const sequelize_1 = require("sequelize");
const database_1 = __importDefault(require("../config/database"));
const User_1 = require("./User");
class AuditLog extends sequelize_1.Model {
    id;
    user_id;
    action;
    description;
    ip_address;
}
exports.AuditLog = AuditLog;
AuditLog.init({
    id: { type: sequelize_1.DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    user_id: { type: sequelize_1.DataTypes.INTEGER },
    action: { type: sequelize_1.DataTypes.STRING(255), allowNull: false },
    description: { type: sequelize_1.DataTypes.TEXT },
    ip_address: { type: sequelize_1.DataTypes.STRING(45) },
}, { sequelize: database_1.default, tableName: "audit_log", timestamps: true, createdAt: "created_at" });
AuditLog.belongsTo(User_1.User, { foreignKey: "user_id" });
//# sourceMappingURL=AuditLog.js.map