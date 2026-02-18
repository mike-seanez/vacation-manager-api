import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { audit_log, audit_logId } from './audit_log';
import type { blog_entries, blog_entriesId } from './blog_entries';
import type { departments, departmentsId } from './departments';
import type { holidays, holidaysId } from './holidays';
import type { roles, rolesId } from './roles';
import type { sessions, sessionsId } from './sessions';
import type { vacation_balances, vacation_balancesId } from './vacation_balances';
import type { vacation_requests, vacation_requestsId } from './vacation_requests';
import type { work_permits, work_permitsId } from './work_permits';

export interface usersAttributes {
  id: number;
  full_name: string;
  birth_date?: string;
  position?: string;
  email: string;
  username: string;
  password: string;
  join_date: string;
  role_id: number;
  avatar?: string;
  preferred_language?: 'es' | 'en';
  active?: number;
  created_at?: Date;
  updated_at?: Date;
  employee_id?: string;
  department_id?: number;
  phone?: string;
  address?: string;
  person_in_charge_id?: number;
}

export type usersPk = "id";
export type usersId = users[usersPk];
export type usersOptionalAttributes = "id" | "birth_date" | "position" | "preferred_language" | "active" | "created_at" | "updated_at" | "department_id" | "phone" | "address" | "person_in_charge_id";
export type usersCreationAttributes = Optional<usersAttributes, usersOptionalAttributes>;

export class users extends Model<usersAttributes, usersCreationAttributes> implements usersAttributes {
  id!: number;
  full_name!: string;
  birth_date?: string;
  position?: string;
  email!: string;
  username!: string;
  password!: string;
  join_date!: string;
  role_id!: number;
  preferred_language?: 'es' | 'en';
  active?: number;
  created_at?: Date;
  updated_at?: Date;
  employee_id!: string;
  department_id?: number;
  phone?: string;
  address?: string;
  person_in_charge_id?: number;

  // users belongsTo departments via department_id
  department!: departments;
  getDepartment!: Sequelize.BelongsToGetAssociationMixin<departments>;
  setDepartment!: Sequelize.BelongsToSetAssociationMixin<departments, departmentsId>;
  createDepartment!: Sequelize.BelongsToCreateAssociationMixin<departments>;
  // users belongsTo roles via role_id
  role!: roles;
  getRole!: Sequelize.BelongsToGetAssociationMixin<roles>;
  setRole!: Sequelize.BelongsToSetAssociationMixin<roles, rolesId>;
  createRole!: Sequelize.BelongsToCreateAssociationMixin<roles>;
  // users hasMany audit_log via user_id
  audit_logs!: audit_log[];
  getAudit_logs!: Sequelize.HasManyGetAssociationsMixin<audit_log>;
  setAudit_logs!: Sequelize.HasManySetAssociationsMixin<audit_log, audit_logId>;
  addAudit_log!: Sequelize.HasManyAddAssociationMixin<audit_log, audit_logId>;
  addAudit_logs!: Sequelize.HasManyAddAssociationsMixin<audit_log, audit_logId>;
  createAudit_log!: Sequelize.HasManyCreateAssociationMixin<audit_log>;
  removeAudit_log!: Sequelize.HasManyRemoveAssociationMixin<audit_log, audit_logId>;
  removeAudit_logs!: Sequelize.HasManyRemoveAssociationsMixin<audit_log, audit_logId>;
  hasAudit_log!: Sequelize.HasManyHasAssociationMixin<audit_log, audit_logId>;
  hasAudit_logs!: Sequelize.HasManyHasAssociationsMixin<audit_log, audit_logId>;
  countAudit_logs!: Sequelize.HasManyCountAssociationsMixin;
  // users hasMany blog_entries via author_id
  blog_entries!: blog_entries[];
  getBlog_entries!: Sequelize.HasManyGetAssociationsMixin<blog_entries>;
  setBlog_entries!: Sequelize.HasManySetAssociationsMixin<blog_entries, blog_entriesId>;
  addBlog_entry!: Sequelize.HasManyAddAssociationMixin<blog_entries, blog_entriesId>;
  addBlog_entries!: Sequelize.HasManyAddAssociationsMixin<blog_entries, blog_entriesId>;
  createBlog_entry!: Sequelize.HasManyCreateAssociationMixin<blog_entries>;
  removeBlog_entry!: Sequelize.HasManyRemoveAssociationMixin<blog_entries, blog_entriesId>;
  removeBlog_entries!: Sequelize.HasManyRemoveAssociationsMixin<blog_entries, blog_entriesId>;
  hasBlog_entry!: Sequelize.HasManyHasAssociationMixin<blog_entries, blog_entriesId>;
  hasBlog_entries!: Sequelize.HasManyHasAssociationsMixin<blog_entries, blog_entriesId>;
  countBlog_entries!: Sequelize.HasManyCountAssociationsMixin;
  // users hasMany holidays via created_by
  holidays!: holidays[];
  getHolidays!: Sequelize.HasManyGetAssociationsMixin<holidays>;
  setHolidays!: Sequelize.HasManySetAssociationsMixin<holidays, holidaysId>;
  addHoliday!: Sequelize.HasManyAddAssociationMixin<holidays, holidaysId>;
  addHolidays!: Sequelize.HasManyAddAssociationsMixin<holidays, holidaysId>;
  createHoliday!: Sequelize.HasManyCreateAssociationMixin<holidays>;
  removeHoliday!: Sequelize.HasManyRemoveAssociationMixin<holidays, holidaysId>;
  removeHolidays!: Sequelize.HasManyRemoveAssociationsMixin<holidays, holidaysId>;
  hasHoliday!: Sequelize.HasManyHasAssociationMixin<holidays, holidaysId>;
  hasHolidays!: Sequelize.HasManyHasAssociationsMixin<holidays, holidaysId>;
  countHolidays!: Sequelize.HasManyCountAssociationsMixin;
  // users hasMany sessions via user_id
  sessions!: sessions[];
  getSessions!: Sequelize.HasManyGetAssociationsMixin<sessions>;
  setSessions!: Sequelize.HasManySetAssociationsMixin<sessions, sessionsId>;
  addSession!: Sequelize.HasManyAddAssociationMixin<sessions, sessionsId>;
  addSessions!: Sequelize.HasManyAddAssociationsMixin<sessions, sessionsId>;
  createSession!: Sequelize.HasManyCreateAssociationMixin<sessions>;
  removeSession!: Sequelize.HasManyRemoveAssociationMixin<sessions, sessionsId>;
  removeSessions!: Sequelize.HasManyRemoveAssociationsMixin<sessions, sessionsId>;
  hasSession!: Sequelize.HasManyHasAssociationMixin<sessions, sessionsId>;
  hasSessions!: Sequelize.HasManyHasAssociationsMixin<sessions, sessionsId>;
  countSessions!: Sequelize.HasManyCountAssociationsMixin;
  // users hasMany vacation_balances via user_id
  vacation_balances!: vacation_balances[];
  getVacation_balances!: Sequelize.HasManyGetAssociationsMixin<vacation_balances>;
  setVacation_balances!: Sequelize.HasManySetAssociationsMixin<vacation_balances, vacation_balancesId>;
  addVacation_balance!: Sequelize.HasManyAddAssociationMixin<vacation_balances, vacation_balancesId>;
  addVacation_balances!: Sequelize.HasManyAddAssociationsMixin<vacation_balances, vacation_balancesId>;
  createVacation_balance!: Sequelize.HasManyCreateAssociationMixin<vacation_balances>;
  removeVacation_balance!: Sequelize.HasManyRemoveAssociationMixin<vacation_balances, vacation_balancesId>;
  removeVacation_balances!: Sequelize.HasManyRemoveAssociationsMixin<vacation_balances, vacation_balancesId>;
  hasVacation_balance!: Sequelize.HasManyHasAssociationMixin<vacation_balances, vacation_balancesId>;
  hasVacation_balances!: Sequelize.HasManyHasAssociationsMixin<vacation_balances, vacation_balancesId>;
  countVacation_balances!: Sequelize.HasManyCountAssociationsMixin;
  // users hasMany vacation_requests via user_id
  vacation_requests!: vacation_requests[];
  getVacation_requests!: Sequelize.HasManyGetAssociationsMixin<vacation_requests>;
  setVacation_requests!: Sequelize.HasManySetAssociationsMixin<vacation_requests, vacation_requestsId>;
  addVacation_request!: Sequelize.HasManyAddAssociationMixin<vacation_requests, vacation_requestsId>;
  addVacation_requests!: Sequelize.HasManyAddAssociationsMixin<vacation_requests, vacation_requestsId>;
  createVacation_request!: Sequelize.HasManyCreateAssociationMixin<vacation_requests>;
  removeVacation_request!: Sequelize.HasManyRemoveAssociationMixin<vacation_requests, vacation_requestsId>;
  removeVacation_requests!: Sequelize.HasManyRemoveAssociationsMixin<vacation_requests, vacation_requestsId>;
  hasVacation_request!: Sequelize.HasManyHasAssociationMixin<vacation_requests, vacation_requestsId>;
  hasVacation_requests!: Sequelize.HasManyHasAssociationsMixin<vacation_requests, vacation_requestsId>;
  countVacation_requests!: Sequelize.HasManyCountAssociationsMixin;
  // users hasMany vacation_requests via reviewed_by
  reviewed_by_vacation_requests!: vacation_requests[];
  getReviewed_by_vacation_requests!: Sequelize.HasManyGetAssociationsMixin<vacation_requests>;
  setReviewed_by_vacation_requests!: Sequelize.HasManySetAssociationsMixin<vacation_requests, vacation_requestsId>;
  addReviewed_by_vacation_request!: Sequelize.HasManyAddAssociationMixin<vacation_requests, vacation_requestsId>;
  addReviewed_by_vacation_requests!: Sequelize.HasManyAddAssociationsMixin<vacation_requests, vacation_requestsId>;
  createReviewed_by_vacation_request!: Sequelize.HasManyCreateAssociationMixin<vacation_requests>;
  removeReviewed_by_vacation_request!: Sequelize.HasManyRemoveAssociationMixin<vacation_requests, vacation_requestsId>;
  removeReviewed_by_vacation_requests!: Sequelize.HasManyRemoveAssociationsMixin<vacation_requests, vacation_requestsId>;
  hasReviewed_by_vacation_request!: Sequelize.HasManyHasAssociationMixin<vacation_requests, vacation_requestsId>;
  hasReviewed_by_vacation_requests!: Sequelize.HasManyHasAssociationsMixin<vacation_requests, vacation_requestsId>;
  countReviewed_by_vacation_requests!: Sequelize.HasManyCountAssociationsMixin;
  // users hasMany work_permits via user_id
  work_permits!: work_permits[];
  getWork_permits!: Sequelize.HasManyGetAssociationsMixin<work_permits>;
  setWork_permits!: Sequelize.HasManySetAssociationsMixin<work_permits, work_permitsId>;
  addWork_permit!: Sequelize.HasManyAddAssociationMixin<work_permits, work_permitsId>;
  addWork_permits!: Sequelize.HasManyAddAssociationsMixin<work_permits, work_permitsId>;
  createWork_permit!: Sequelize.HasManyCreateAssociationMixin<work_permits>;
  removeWork_permit!: Sequelize.HasManyRemoveAssociationMixin<work_permits, work_permitsId>;
  removeWork_permits!: Sequelize.HasManyRemoveAssociationsMixin<work_permits, work_permitsId>;
  hasWork_permit!: Sequelize.HasManyHasAssociationMixin<work_permits, work_permitsId>;
  hasWork_permits!: Sequelize.HasManyHasAssociationsMixin<work_permits, work_permitsId>;
  countWork_permits!: Sequelize.HasManyCountAssociationsMixin;
  // users hasMany work_permits via reviewed_by
  reviewed_by_work_permits!: work_permits[];
  getReviewed_by_work_permits!: Sequelize.HasManyGetAssociationsMixin<work_permits>;
  setReviewed_by_work_permits!: Sequelize.HasManySetAssociationsMixin<work_permits, work_permitsId>;
  addReviewed_by_work_permit!: Sequelize.HasManyAddAssociationMixin<work_permits, work_permitsId>;
  addReviewed_by_work_permits!: Sequelize.HasManyAddAssociationsMixin<work_permits, work_permitsId>;
  createReviewed_by_work_permit!: Sequelize.HasManyCreateAssociationMixin<work_permits>;
  removeReviewed_by_work_permit!: Sequelize.HasManyRemoveAssociationMixin<work_permits, work_permitsId>;
  removeReviewed_by_work_permits!: Sequelize.HasManyRemoveAssociationsMixin<work_permits, work_permitsId>;
  hasReviewed_by_work_permit!: Sequelize.HasManyHasAssociationMixin<work_permits, work_permitsId>;
  hasReviewed_by_work_permits!: Sequelize.HasManyHasAssociationsMixin<work_permits, work_permitsId>;
  countReviewed_by_work_permits!: Sequelize.HasManyCountAssociationsMixin;

  static initModel(sequelize: Sequelize.Sequelize): typeof users {
    return users.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    full_name: {
      type: DataTypes.STRING(150),
      allowNull: false
    },
    birth_date: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    position: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: "email"
    },
    username: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: "username"
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    join_date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    role_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'roles',
        key: 'id'
      }
    },
    avatar: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    preferred_language: {
      type: DataTypes.ENUM('es','en'),
      allowNull: true,
      defaultValue: "es"
    },
    active: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: 1
    },
    employee_id: {
      type: DataTypes.STRING(50),
      allowNull: true,
      unique: "employee_id"
    },
    department_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'departments',
        key: 'id'
      }
    },
    phone: {
      type: DataTypes.STRING(20),
      allowNull: true
    },
    address: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    person_in_charge_id: {
      type: DataTypes.INTEGER,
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
