"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const sequelize_1 = require("sequelize");
const database_1 = __importDefault(require("../config/database"));
const Role_1 = require("./Role");
const Departament_1 = require("./Departament");
class User extends sequelize_1.Model {
    id;
    employee_id;
    full_name;
    birth_date;
    position;
    department_id;
    email;
    username;
    password;
    phone;
    address;
    join_date;
    role_id;
    preferred_language;
    active;
}
exports.User = User;
User.init({
    id: { type: sequelize_1.DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    employee_id: { type: sequelize_1.DataTypes.STRING(50), allowNull: false, unique: true },
    full_name: { type: sequelize_1.DataTypes.STRING(150), allowNull: false },
    birth_date: { type: sequelize_1.DataTypes.DATE },
    position: { type: sequelize_1.DataTypes.STRING(100) },
    department_id: { type: sequelize_1.DataTypes.INTEGER },
    email: { type: sequelize_1.DataTypes.STRING(150), allowNull: false, unique: true },
    username: { type: sequelize_1.DataTypes.STRING(100), allowNull: false, unique: true },
    password: { type: sequelize_1.DataTypes.STRING(255), allowNull: false },
    phone: { type: sequelize_1.DataTypes.STRING(20) },
    address: { type: sequelize_1.DataTypes.STRING(255) },
    join_date: { type: sequelize_1.DataTypes.DATE, allowNull: false },
    role_id: { type: sequelize_1.DataTypes.INTEGER, allowNull: false },
    preferred_language: { type: sequelize_1.DataTypes.ENUM("es", "en"), defaultValue: "es" },
    active: { type: sequelize_1.DataTypes.BOOLEAN, defaultValue: true },
}, {
    sequelize: database_1.default,
    tableName: "users",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
});
Role_1.Role.hasMany(User, { foreignKey: "role_id", as: "users" });
User.belongsTo(Role_1.Role, { foreignKey: "role_id", as: "role" });
Departament_1.Department.hasMany(User, { foreignKey: "department_id", as: "users" });
User.belongsTo(Departament_1.Department, { foreignKey: "department_id", as: "department" });
//# sourceMappingURL=User.js.map