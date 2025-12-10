"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.work_permits = exports.vacation_requests = exports.vacation_balances = exports.users = exports.sessions = exports.roles = exports.holidays = exports.departments = exports.blog_entries = exports.blog_blocks = exports.audit_log = void 0;
exports.initModels = initModels;
const audit_log_1 = require("./audit_log");
Object.defineProperty(exports, "audit_log", { enumerable: true, get: function () { return audit_log_1.audit_log; } });
const blog_blocks_1 = require("./blog_blocks");
Object.defineProperty(exports, "blog_blocks", { enumerable: true, get: function () { return blog_blocks_1.blog_blocks; } });
const blog_entries_1 = require("./blog_entries");
Object.defineProperty(exports, "blog_entries", { enumerable: true, get: function () { return blog_entries_1.blog_entries; } });
const departments_1 = require("./departments");
Object.defineProperty(exports, "departments", { enumerable: true, get: function () { return departments_1.departments; } });
const holidays_1 = require("./holidays");
Object.defineProperty(exports, "holidays", { enumerable: true, get: function () { return holidays_1.holidays; } });
const roles_1 = require("./roles");
Object.defineProperty(exports, "roles", { enumerable: true, get: function () { return roles_1.roles; } });
const sessions_1 = require("./sessions");
Object.defineProperty(exports, "sessions", { enumerable: true, get: function () { return sessions_1.sessions; } });
const users_1 = require("./users");
Object.defineProperty(exports, "users", { enumerable: true, get: function () { return users_1.users; } });
const vacation_balances_1 = require("./vacation_balances");
Object.defineProperty(exports, "vacation_balances", { enumerable: true, get: function () { return vacation_balances_1.vacation_balances; } });
const vacation_requests_1 = require("./vacation_requests");
Object.defineProperty(exports, "vacation_requests", { enumerable: true, get: function () { return vacation_requests_1.vacation_requests; } });
const work_permits_1 = require("./work_permits");
Object.defineProperty(exports, "work_permits", { enumerable: true, get: function () { return work_permits_1.work_permits; } });
function initModels(sequelize) {
    const audit_log = audit_log_1.audit_log.initModel(sequelize);
    const blog_blocks = blog_blocks_1.blog_blocks.initModel(sequelize);
    const blog_entries = blog_entries_1.blog_entries.initModel(sequelize);
    const departments = departments_1.departments.initModel(sequelize);
    const holidays = holidays_1.holidays.initModel(sequelize);
    const roles = roles_1.roles.initModel(sequelize);
    const sessions = sessions_1.sessions.initModel(sequelize);
    const users = users_1.users.initModel(sequelize);
    const vacation_balances = vacation_balances_1.vacation_balances.initModel(sequelize);
    const vacation_requests = vacation_requests_1.vacation_requests.initModel(sequelize);
    const work_permits = work_permits_1.work_permits.initModel(sequelize);
    blog_blocks.belongsTo(blog_entries, { as: "blog_entry", foreignKey: "blog_entry_id" });
    blog_entries.hasMany(blog_blocks, { as: "blog_blocks", foreignKey: "blog_entry_id" });
    users.belongsTo(departments, { as: "department", foreignKey: "department_id" });
    departments.hasMany(users, { as: "users", foreignKey: "department_id" });
    users.belongsTo(roles, { as: "role", foreignKey: "role_id" });
    roles.hasMany(users, { as: "users", foreignKey: "role_id" });
    audit_log.belongsTo(users, { as: "user", foreignKey: "user_id" });
    users.hasMany(audit_log, { as: "audit_logs", foreignKey: "user_id" });
    blog_entries.belongsTo(users, { as: "author", foreignKey: "author_id" });
    users.hasMany(blog_entries, { as: "blog_entries", foreignKey: "author_id" });
    holidays.belongsTo(users, { as: "created_by_user", foreignKey: "created_by" });
    users.hasMany(holidays, { as: "holidays", foreignKey: "created_by" });
    sessions.belongsTo(users, { as: "user", foreignKey: "user_id" });
    users.hasMany(sessions, { as: "sessions", foreignKey: "user_id" });
    vacation_balances.belongsTo(users, { as: "user", foreignKey: "user_id" });
    users.hasMany(vacation_balances, { as: "vacation_balances", foreignKey: "user_id" });
    vacation_requests.belongsTo(users, { as: "user", foreignKey: "user_id" });
    users.hasMany(vacation_requests, { as: "vacation_requests", foreignKey: "user_id" });
    vacation_requests.belongsTo(users, { as: "reviewed_by_user", foreignKey: "reviewed_by" });
    users.hasMany(vacation_requests, { as: "reviewed_by_vacation_requests", foreignKey: "reviewed_by" });
    work_permits.belongsTo(users, { as: "user", foreignKey: "user_id" });
    users.hasMany(work_permits, { as: "work_permits", foreignKey: "user_id" });
    work_permits.belongsTo(users, { as: "reviewed_by_user", foreignKey: "reviewed_by" });
    users.hasMany(work_permits, { as: "reviewed_by_work_permits", foreignKey: "reviewed_by" });
    return {
        audit_log: audit_log,
        blog_blocks: blog_blocks,
        blog_entries: blog_entries,
        departments: departments,
        holidays: holidays,
        roles: roles,
        sessions: sessions,
        users: users,
        vacation_balances: vacation_balances,
        vacation_requests: vacation_requests,
        work_permits: work_permits,
    };
}
//# sourceMappingURL=init-models.js.map