"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.audit_log = void 0;
const sequelize_1 = require("sequelize");
class audit_log extends sequelize_1.Model {
    id;
    user_id;
    action;
    description;
    ip_address;
    created_at;
    // audit_log belongsTo users via user_id
    user;
    getUser;
    setUser;
    createUser;
    static initModel(sequelize) {
        return audit_log.init({
            id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            user_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'users',
                    key: 'id'
                }
            },
            action: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: true
            },
            description: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
            },
            ip_address: {
                type: sequelize_1.DataTypes.STRING(45),
                allowNull: true
            }
        }, {
            sequelize,
            tableName: 'audit_log',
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
exports.audit_log = audit_log;
//# sourceMappingURL=audit_log.js.map