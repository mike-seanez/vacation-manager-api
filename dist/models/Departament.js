"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Department = void 0;
const sequelize_1 = require("sequelize");
const database_1 = __importDefault(require("../config/database"));
class Department extends sequelize_1.Model {
    id;
    name;
    description;
}
exports.Department = Department;
Department.init({
    id: { type: sequelize_1.DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: sequelize_1.DataTypes.STRING(100), allowNull: false },
    description: { type: sequelize_1.DataTypes.STRING(255) },
}, { sequelize: database_1.default, tableName: "departments", timestamps: true, createdAt: "created_at" });
//# sourceMappingURL=Departament.js.map