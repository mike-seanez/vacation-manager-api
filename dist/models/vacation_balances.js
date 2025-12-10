"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.vacation_balances = void 0;
const sequelize_1 = require("sequelize");
class vacation_balances extends sequelize_1.Model {
    id;
    user_id;
    year;
    available_days;
    used_days;
    updated_at;
    // vacation_balances belongsTo users via user_id
    user;
    getUser;
    setUser;
    createUser;
    static initModel(sequelize) {
        return vacation_balances.init({
            id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            user_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'users',
                    key: 'id'
                }
            },
            year: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false
            },
            available_days: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false
            },
            used_days: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                defaultValue: 0
            }
        }, {
            sequelize,
            tableName: 'vacation_balances',
            timestamps: true,
            createdAt: false,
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
                    name: "user_id",
                    using: "BTREE",
                    fields: [
                        { name: "user_id" },
                    ]
                },
            ]
        });
    }
}
exports.vacation_balances = vacation_balances;
//# sourceMappingURL=vacation_balances.js.map