"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.holidays = void 0;
const sequelize_1 = require("sequelize");
class holidays extends sequelize_1.Model {
    id;
    date;
    description;
    year;
    created_by;
    created_at;
    // holidays belongsTo users via created_by
    created_by_user;
    getCreated_by_user;
    setCreated_by_user;
    createCreated_by_user;
    static initModel(sequelize) {
        return holidays.init({
            id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: false
            },
            description: {
                type: sequelize_1.DataTypes.STRING(150),
                allowNull: true
            },
            year: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false
            },
            created_by: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'users',
                    key: 'id'
                }
            }
        }, {
            sequelize,
            tableName: 'holidays',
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
                {
                    name: "created_by",
                    using: "BTREE",
                    fields: [
                        { name: "created_by" },
                    ]
                },
            ]
        });
    }
}
exports.holidays = holidays;
//# sourceMappingURL=holidays.js.map