"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Holiday = void 0;
const sequelize_1 = require("sequelize");
const database_1 = __importDefault(require("../config/database"));
const User_1 = require("./User");
class Holiday extends sequelize_1.Model {
    id;
    date;
    description;
    year;
    created_by;
}
exports.Holiday = Holiday;
Holiday.init({
    id: { type: sequelize_1.DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    date: { type: sequelize_1.DataTypes.DATE, allowNull: false },
    description: { type: sequelize_1.DataTypes.STRING(150) },
    year: { type: sequelize_1.DataTypes.INTEGER, allowNull: false },
    created_by: { type: sequelize_1.DataTypes.INTEGER },
}, { sequelize: database_1.default, tableName: "holidays", timestamps: true, createdAt: "created_at" });
Holiday.belongsTo(User_1.User, { foreignKey: "created_by", as: "creator" });
//# sourceMappingURL=Holiday.js.map