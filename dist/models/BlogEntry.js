"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlogEntry = void 0;
const sequelize_1 = require("sequelize");
const database_1 = __importDefault(require("../config/database"));
const User_1 = require("./User");
class BlogEntry extends sequelize_1.Model {
    id;
    title;
    cover_image;
    author_id;
    created_at;
    updated_at;
}
exports.BlogEntry = BlogEntry;
BlogEntry.init({
    id: { type: sequelize_1.DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    title: { type: sequelize_1.DataTypes.STRING(255), allowNull: false },
    cover_image: { type: sequelize_1.DataTypes.STRING(255) },
    author_id: { type: sequelize_1.DataTypes.INTEGER, allowNull: false },
}, {
    sequelize: database_1.default,
    tableName: "blog_entries",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
});
// Asociación con User
User_1.User.hasMany(BlogEntry, { foreignKey: "author_id", as: "blogEntries" });
BlogEntry.belongsTo(User_1.User, { foreignKey: "author_id", as: "author" });
//# sourceMappingURL=BlogEntry.js.map