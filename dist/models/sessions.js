"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sessions = void 0;
const sequelize_1 = require("sequelize");
class sessions extends sequelize_1.Model {
    id;
    user_id;
    jwt_token;
    expires_at;
    active;
    created_at;
    // sessions belongsTo users via user_id
    user;
    getUser;
    setUser;
    createUser;
    static initModel(sequelize) {
        return sessions.init({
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
            jwt_token: {
                type: sequelize_1.DataTypes.STRING(512),
                allowNull: false
            },
            expires_at: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: false
            },
            active: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: true,
                defaultValue: 1
            }
        }, {
            sequelize,
            tableName: 'sessions',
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
exports.sessions = sessions;
//# sourceMappingURL=sessions.js.map