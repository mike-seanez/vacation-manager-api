"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.work_permits = void 0;
const sequelize_1 = require("sequelize");
class work_permits extends sequelize_1.Model {
    id;
    user_id;
    permit_date;
    start_time;
    end_time;
    reason;
    status;
    reviewed_by;
    created_at;
    updated_at;
    // work_permits belongsTo users via user_id
    user;
    getUser;
    setUser;
    createUser;
    // work_permits belongsTo users via reviewed_by
    reviewed_by_user;
    getReviewed_by_user;
    setReviewed_by_user;
    createReviewed_by_user;
    static initModel(sequelize) {
        return work_permits.init({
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
            permit_date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: false
            },
            start_time: {
                type: sequelize_1.DataTypes.TIME,
                allowNull: false
            },
            end_time: {
                type: sequelize_1.DataTypes.TIME,
                allowNull: false
            },
            reason: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
            },
            status: {
                type: sequelize_1.DataTypes.ENUM('pending', 'approved', 'denied'),
                allowNull: true,
                defaultValue: "pending"
            },
            reviewed_by: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'users',
                    key: 'id'
                }
            }
        }, {
            sequelize,
            tableName: 'work_permits',
            timestamps: true,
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
                {
                    name: "reviewed_by",
                    using: "BTREE",
                    fields: [
                        { name: "reviewed_by" },
                    ]
                },
            ]
        });
    }
}
exports.work_permits = work_permits;
//# sourceMappingURL=work_permits.js.map