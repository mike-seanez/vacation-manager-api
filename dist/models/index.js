"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlogBlock = exports.BlogEntry = exports.AuditLog = exports.Session = exports.WorkPermit = exports.VacationRequest = exports.VacationBalance = exports.Holiday = exports.User = exports.Role = exports.Sequelize = exports.sequelize = void 0;
const sequelize_1 = require("sequelize");
Object.defineProperty(exports, "Sequelize", { enumerable: true, get: function () { return sequelize_1.Sequelize; } });
const database_1 = __importDefault(require("../config/database"));
exports.sequelize = database_1.default;
// Import individual models
const Role_1 = require("./Role");
Object.defineProperty(exports, "Role", { enumerable: true, get: function () { return Role_1.Role; } });
const User_1 = require("./User");
Object.defineProperty(exports, "User", { enumerable: true, get: function () { return User_1.User; } });
const Holiday_1 = require("./Holiday");
Object.defineProperty(exports, "Holiday", { enumerable: true, get: function () { return Holiday_1.Holiday; } });
const VacationBalance_1 = require("./VacationBalance");
Object.defineProperty(exports, "VacationBalance", { enumerable: true, get: function () { return VacationBalance_1.VacationBalance; } });
const VacationRequest_1 = require("./VacationRequest");
Object.defineProperty(exports, "VacationRequest", { enumerable: true, get: function () { return VacationRequest_1.VacationRequest; } });
const WorkPermit_1 = require("./WorkPermit");
Object.defineProperty(exports, "WorkPermit", { enumerable: true, get: function () { return WorkPermit_1.WorkPermit; } });
const Session_1 = require("./Session");
Object.defineProperty(exports, "Session", { enumerable: true, get: function () { return Session_1.Session; } });
const AuditLog_1 = require("./AuditLog");
Object.defineProperty(exports, "AuditLog", { enumerable: true, get: function () { return AuditLog_1.AuditLog; } });
const BlogEntry_1 = require("./BlogEntry");
Object.defineProperty(exports, "BlogEntry", { enumerable: true, get: function () { return BlogEntry_1.BlogEntry; } });
const BlogBlock_1 = require("./BlogBlock");
Object.defineProperty(exports, "BlogBlock", { enumerable: true, get: function () { return BlogBlock_1.BlogBlock; } });
// ================================
// 🧩 MODEL ASSOCIATIONS
// ================================
// Role ↔ User
Role_1.Role.hasMany(User_1.User, { foreignKey: "role_id", as: "users" });
User_1.User.belongsTo(Role_1.Role, { foreignKey: "role_id", as: "role" });
// User ↔ VacationBalance
User_1.User.hasMany(VacationBalance_1.VacationBalance, { foreignKey: "user_id", as: "vacationBalances" });
VacationBalance_1.VacationBalance.belongsTo(User_1.User, { foreignKey: "user_id", as: "user" });
// User ↔ VacationRequest
User_1.User.hasMany(VacationRequest_1.VacationRequest, { foreignKey: "user_id", as: "vacationRequests" });
VacationRequest_1.VacationRequest.belongsTo(User_1.User, { foreignKey: "user_id", as: "employee" });
// Reviewer ↔ VacationRequest
User_1.User.hasMany(VacationRequest_1.VacationRequest, { foreignKey: "reviewed_by", as: "reviewedVacationRequests" });
VacationRequest_1.VacationRequest.belongsTo(User_1.User, { foreignKey: "reviewed_by", as: "reviewer" });
// User ↔ WorkPermit
User_1.User.hasMany(WorkPermit_1.WorkPermit, { foreignKey: "user_id", as: "workPermits" });
WorkPermit_1.WorkPermit.belongsTo(User_1.User, { foreignKey: "user_id", as: "employee" });
// Reviewer ↔ WorkPermit
User_1.User.hasMany(WorkPermit_1.WorkPermit, { foreignKey: "reviewed_by", as: "reviewedWorkPermits" });
WorkPermit_1.WorkPermit.belongsTo(User_1.User, { foreignKey: "reviewed_by", as: "reviewer" });
// Holiday ↔ User (creator)
Holiday_1.Holiday.belongsTo(User_1.User, { foreignKey: "created_by", as: "creator" });
User_1.User.hasMany(Holiday_1.Holiday, { foreignKey: "created_by", as: "createdHolidays" });
// Session ↔ User
Session_1.Session.belongsTo(User_1.User, { foreignKey: "user_id", as: "user" });
User_1.User.hasMany(Session_1.Session, { foreignKey: "user_id", as: "sessions" });
// AuditLog ↔ User
AuditLog_1.AuditLog.belongsTo(User_1.User, { foreignKey: "user_id", as: "user" });
User_1.User.hasMany(AuditLog_1.AuditLog, { foreignKey: "user_id", as: "auditLogs" });
BlogEntry_1.BlogEntry.hasMany(BlogBlock_1.BlogBlock, { foreignKey: "blog_entry_id", as: "blocks" });
BlogBlock_1.BlogBlock.belongsTo(BlogEntry_1.BlogEntry, { foreignKey: "blog_entry_id", as: "entry" });
//# sourceMappingURL=index.js.map