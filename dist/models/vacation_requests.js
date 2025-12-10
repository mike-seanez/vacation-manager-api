"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.vacation_requests = void 0;
const sequelize_1 = require("sequelize");
class vacation_requests extends sequelize_1.Model {
    id;
    user_id;
    start_date;
    end_date;
    total_days;
    status;
    reason;
    response;
    reviewed_by;
    created_at;
    updated_at;
    // vacation_requests belongsTo users via user_id
    user;
    getUser;
    setUser;
    createUser;
    // vacation_requests belongsTo users via reviewed_by
    reviewed_by_user;
    getReviewed_by_user;
    setReviewed_by_user;
    createReviewed_by_user;
    static initModel(sequelize) {
        return vacation_requests.init({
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
            start_date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: false
            },
            end_date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: false
            },
            total_days: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false
            },
            status: {
                type: sequelize_1.DataTypes.ENUM('pending', 'approved', 'denied'),
                allowNull: true,
                defaultValue: "pending"
            },
            reason: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
            },
            response: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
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
            tableName: 'vacation_requests',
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
exports.vacation_requests = vacation_requests;
//# sourceMappingURL=vacation_requests.js.map