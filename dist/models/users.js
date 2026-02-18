"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.users = void 0;
const sequelize_1 = require("sequelize");
class users extends sequelize_1.Model {
    id;
    full_name;
    birth_date;
    position;
    email;
    username;
    password;
    join_date;
    role_id;
    preferred_language;
    active;
    created_at;
    updated_at;
    employee_id;
    department_id;
    phone;
    address;
    person_in_charge_id;
    // users belongsTo departments via department_id
    department;
    getDepartment;
    setDepartment;
    createDepartment;
    // users belongsTo roles via role_id
    role;
    getRole;
    setRole;
    createRole;
    // users hasMany audit_log via user_id
    audit_logs;
    getAudit_logs;
    setAudit_logs;
    addAudit_log;
    addAudit_logs;
    createAudit_log;
    removeAudit_log;
    removeAudit_logs;
    hasAudit_log;
    hasAudit_logs;
    countAudit_logs;
    // users hasMany blog_entries via author_id
    blog_entries;
    getBlog_entries;
    setBlog_entries;
    addBlog_entry;
    addBlog_entries;
    createBlog_entry;
    removeBlog_entry;
    removeBlog_entries;
    hasBlog_entry;
    hasBlog_entries;
    countBlog_entries;
    // users hasMany holidays via created_by
    holidays;
    getHolidays;
    setHolidays;
    addHoliday;
    addHolidays;
    createHoliday;
    removeHoliday;
    removeHolidays;
    hasHoliday;
    hasHolidays;
    countHolidays;
    // users hasMany sessions via user_id
    sessions;
    getSessions;
    setSessions;
    addSession;
    addSessions;
    createSession;
    removeSession;
    removeSessions;
    hasSession;
    hasSessions;
    countSessions;
    // users hasMany vacation_balances via user_id
    vacation_balances;
    getVacation_balances;
    setVacation_balances;
    addVacation_balance;
    addVacation_balances;
    createVacation_balance;
    removeVacation_balance;
    removeVacation_balances;
    hasVacation_balance;
    hasVacation_balances;
    countVacation_balances;
    // users hasMany vacation_requests via user_id
    vacation_requests;
    getVacation_requests;
    setVacation_requests;
    addVacation_request;
    addVacation_requests;
    createVacation_request;
    removeVacation_request;
    removeVacation_requests;
    hasVacation_request;
    hasVacation_requests;
    countVacation_requests;
    // users hasMany vacation_requests via reviewed_by
    reviewed_by_vacation_requests;
    getReviewed_by_vacation_requests;
    setReviewed_by_vacation_requests;
    addReviewed_by_vacation_request;
    addReviewed_by_vacation_requests;
    createReviewed_by_vacation_request;
    removeReviewed_by_vacation_request;
    removeReviewed_by_vacation_requests;
    hasReviewed_by_vacation_request;
    hasReviewed_by_vacation_requests;
    countReviewed_by_vacation_requests;
    // users hasMany work_permits via user_id
    work_permits;
    getWork_permits;
    setWork_permits;
    addWork_permit;
    addWork_permits;
    createWork_permit;
    removeWork_permit;
    removeWork_permits;
    hasWork_permit;
    hasWork_permits;
    countWork_permits;
    // users hasMany work_permits via reviewed_by
    reviewed_by_work_permits;
    getReviewed_by_work_permits;
    setReviewed_by_work_permits;
    addReviewed_by_work_permit;
    addReviewed_by_work_permits;
    createReviewed_by_work_permit;
    removeReviewed_by_work_permit;
    removeReviewed_by_work_permits;
    hasReviewed_by_work_permit;
    hasReviewed_by_work_permits;
    countReviewed_by_work_permits;
    static initModel(sequelize) {
        return users.init({
            id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            full_name: {
                type: sequelize_1.DataTypes.STRING(150),
                allowNull: false
            },
            birth_date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: true
            },
            position: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: true
            },
            email: {
                type: sequelize_1.DataTypes.STRING(150),
                allowNull: false,
                unique: "email"
            },
            username: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: false,
                unique: "username"
            },
            password: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: false
            },
            join_date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: false
            },
            role_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'roles',
                    key: 'id'
                }
            },
            avatar: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: true
            },
            preferred_language: {
                type: sequelize_1.DataTypes.ENUM('es', 'en'),
                allowNull: true,
                defaultValue: "es"
            },
            active: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: true,
                defaultValue: 1
            },
            employee_id: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true,
                unique: "employee_id"
            },
            department_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'departments',
                    key: 'id'
                }
            },
            phone: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: true
            },
            address: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: true
            },
            person_in_charge_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                references: {
                    model: 'users',
                    key: 'id'
                }
            }
        }, {
            sequelize,
            tableName: 'users',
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
                    name: "email",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "email" },
                    ]
                },
                {
                    name: "username",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "username" },
                    ]
                },
                {
                    name: "employee_id",
                    unique: true,
                    using: "BTREE",
                    fields: [
                        { name: "employee_id" },
                    ]
                },
                {
                    name: "role_id",
                    using: "BTREE",
                    fields: [
                        { name: "role_id" },
                    ]
                },
                {
                    name: "department_id",
                    using: "BTREE",
                    fields: [
                        { name: "department_id" },
                    ]
                },
                {
                    name: "person_in_charge_id",
                    using: "BTREE",
                    fields: [
                        { name: "person_in_charge_id" },
                    ]
                },
            ]
        });
    }
}
exports.users = users;
//# sourceMappingURL=users.js.map