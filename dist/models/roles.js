"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roles = void 0;
const sequelize_1 = require("sequelize");
class roles extends sequelize_1.Model {
    id;
    name;
    description;
    // roles hasMany users via role_id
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
        return roles.init({
            id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            name: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: false,
                unique: "name"
            },
            description: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: true
            }
        }, {
            sequelize,
            tableName: 'roles',
            timestamps: false,
            indexes: [
                {
                    name: "PRIMARY",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "id" },
                    ]
                },
                {
                    name: "name",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "name" },
                    ]
                },
            ]
        });
    }
}
exports.roles = roles;
//# sourceMappingURL=roles.js.map