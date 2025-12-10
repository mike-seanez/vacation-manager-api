"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlogBlock = void 0;
const sequelize_1 = require("sequelize");
const database_1 = __importDefault(require("../config/database"));
const BlogEntry_1 = require("./BlogEntry");
class BlogBlock extends sequelize_1.Model {
    id;
    blog_entry_id;
    block_type;
    content;
    image_url;
    position;
}
exports.BlogBlock = BlogBlock;
BlogBlock.init({
    id: { type: sequelize_1.DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    blog_entry_id: { type: sequelize_1.DataTypes.INTEGER, allowNull: false },
    block_type: { type: sequelize_1.DataTypes.ENUM("text", "image"), allowNull: false },
    content: { type: sequelize_1.DataTypes.TEXT },
    image_url: { type: sequelize_1.DataTypes.STRING(255) },
    position: { type: sequelize_1.DataTypes.INTEGER, allowNull: false },
}, {
    sequelize: database_1.default,
    tableName: "blog_blocks",
    timestamps: false,
});
// Asociación con BlogEntry
BlogEntry_1.BlogEntry.hasMany(BlogBlock, { foreignKey: "blog_entry_id", as: "blocks" });
BlogBlock.belongsTo(BlogEntry_1.BlogEntry, { foreignKey: "blog_entry_id", as: "entry" });
//# sourceMappingURL=BlogBlock.js.map