import type { Sequelize } from "sequelize";
import { audit_log as _audit_log } from "./audit_log";
import type { audit_logAttributes, audit_logCreationAttributes } from "./audit_log";
import { blog_blocks as _blog_blocks } from "./blog_blocks";
import type { blog_blocksAttributes, blog_blocksCreationAttributes } from "./blog_blocks";
import { blog_entries as _blog_entries } from "./blog_entries";
import type { blog_entriesAttributes, blog_entriesCreationAttributes } from "./blog_entries";
import { departments as _departments } from "./departments";
import type { departmentsAttributes, departmentsCreationAttributes } from "./departments";
import { holidays as _holidays } from "./holidays";
import type { holidaysAttributes, holidaysCreationAttributes } from "./holidays";
import { roles as _roles } from "./roles";
import type { rolesAttributes, rolesCreationAttributes } from "./roles";
import { sessions as _sessions } from "./sessions";
import type { sessionsAttributes, sessionsCreationAttributes } from "./sessions";
import { users as _users } from "./users";
import type { usersAttributes, usersCreationAttributes } from "./users";
import { vacation_balances as _vacation_balances } from "./vacation_balances";
import type { vacation_balancesAttributes, vacation_balancesCreationAttributes } from "./vacation_balances";
import { vacation_requests as _vacation_requests } from "./vacation_requests";
import type { vacation_requestsAttributes, vacation_requestsCreationAttributes } from "./vacation_requests";
import { work_permits as _work_permits } from "./work_permits";
import type { work_permitsAttributes, work_permitsCreationAttributes } from "./work_permits";

export {
  _audit_log as audit_log,
  _blog_blocks as blog_blocks,
  _blog_entries as blog_entries,
  _departments as departments,
  _holidays as holidays,
  _roles as roles,
  _sessions as sessions,
  _users as users,
  _vacation_balances as vacation_balances,
  _vacation_requests as vacation_requests,
  _work_permits as work_permits,
};

export type {
  audit_logAttributes,
  audit_logCreationAttributes,
  blog_blocksAttributes,
  blog_blocksCreationAttributes,
  blog_entriesAttributes,
  blog_entriesCreationAttributes,
  departmentsAttributes,
  departmentsCreationAttributes,
  holidaysAttributes,
  holidaysCreationAttributes,
  rolesAttributes,
  rolesCreationAttributes,
  sessionsAttributes,
  sessionsCreationAttributes,
  usersAttributes,
  usersCreationAttributes,
  vacation_balancesAttributes,
  vacation_balancesCreationAttributes,
  vacation_requestsAttributes,
  vacation_requestsCreationAttributes,
  work_permitsAttributes,
  work_permitsCreationAttributes,
};

export function initModels(sequelize: Sequelize) {
  const audit_log = _audit_log.initModel(sequelize);
  const blog_blocks = _blog_blocks.initModel(sequelize);
  const blog_entries = _blog_entries.initModel(sequelize);
  const departments = _departments.initModel(sequelize);
  const holidays = _holidays.initModel(sequelize);
  const roles = _roles.initModel(sequelize);
  const sessions = _sessions.initModel(sequelize);
  const users = _users.initModel(sequelize);
  const vacation_balances = _vacation_balances.initModel(sequelize);
  const vacation_requests = _vacation_requests.initModel(sequelize);
  const work_permits = _work_permits.initModel(sequelize);

  blog_blocks.belongsTo(blog_entries, { as: "blog_entry", foreignKey: "blog_entry_id"});
  blog_entries.hasMany(blog_blocks, { as: "blog_blocks", foreignKey: "blog_entry_id"});
  users.belongsTo(departments, { as: "department", foreignKey: "department_id"});
  departments.hasMany(users, { as: "users", foreignKey: "department_id"});
  users.belongsTo(roles, { as: "role", foreignKey: "role_id"});
  roles.hasMany(users, { as: "users", foreignKey: "role_id"});
  audit_log.belongsTo(users, { as: "user", foreignKey: "user_id"});
  users.hasMany(audit_log, { as: "audit_logs", foreignKey: "user_id"});
  blog_entries.belongsTo(users, { as: "author", foreignKey: "author_id"});
  users.hasMany(blog_entries, { as: "blog_entries", foreignKey: "author_id"});
  holidays.belongsTo(users, { as: "created_by_user", foreignKey: "created_by"});
  users.hasMany(holidays, { as: "holidays", foreignKey: "created_by"});
  sessions.belongsTo(users, { as: "user", foreignKey: "user_id"});
  users.hasMany(sessions, { as: "sessions", foreignKey: "user_id"});
  vacation_balances.belongsTo(users, { as: "user", foreignKey: "user_id"});
  users.hasMany(vacation_balances, { as: "vacation_balances", foreignKey: "user_id"});
  vacation_requests.belongsTo(users, { as: "user", foreignKey: "user_id"});
  users.hasMany(vacation_requests, { as: "vacation_requests", foreignKey: "user_id"});
  vacation_requests.belongsTo(users, { as: "reviewed_by_user", foreignKey: "reviewed_by"});
  users.hasMany(vacation_requests, { as: "reviewed_by_vacation_requests", foreignKey: "reviewed_by"});
  work_permits.belongsTo(users, { as: "user", foreignKey: "user_id"});
  users.hasMany(work_permits, { as: "work_permits", foreignKey: "user_id"});
  work_permits.belongsTo(users, { as: "reviewed_by_user", foreignKey: "reviewed_by"});
  users.hasMany(work_permits, { as: "reviewed_by_work_permits", foreignKey: "reviewed_by"});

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
