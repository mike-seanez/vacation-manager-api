"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Session = void 0;
const sequelize_1 = require("sequelize");
const database_1 = __importDefault(require("../config/database"));
const User_1 = require("./User");
class Session extends sequelize_1.Model {
    id;
    user_id;
    jwt_token;
    expires_at;
    active;
}
exports.Session = Session;
Session.init({
    id: { type: sequelize_1.DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    user_id: { type: sequelize_1.DataTypes.INTEGER, allowNull: false },
    jwt_token: { type: sequelize_1.DataTypes.STRING(512), allowNull: false },
    expires_at: { type: sequelize_1.DataTypes.DATE, allowNull: false },
    active: { type: sequelize_1.DataTypes.BOOLEAN, defaultValue: true },
}, { sequelize: database_1.default, tableName: "sessions", timestamps: true, createdAt: "created_at" });
Session.belongsTo(User_1.User, { foreignKey: "user_id" });
//# sourceMappingURL=Session.js.map