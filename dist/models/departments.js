"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.departments = void 0;
const sequelize_1 = require("sequelize");
class departments extends sequelize_1.Model {
    id;
    name;
    description;
    created_at;
    // departments hasMany users via department_id
    users;
    getUsers;
    setUsers;
    addUser;
    addUsers;
    createUser;
    removeUser;
    removeUsers;
    hasUser;
    hasUsers;
    countUsers;
    static initModel(sequelize) {
        return departments.init({
            id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            name: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: false
            },
            description: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: true
            }
        }, {
            sequelize,
            tableName: 'departments',
            timestamps: true,
            updatedAt: false,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "id" },
                    ]
                },
            ]
        });
    }
}
exports.departments = departments;
//# sourceMappingURL=departments.js.map