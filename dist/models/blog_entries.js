"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.blog_entries = void 0;
const sequelize_1 = require("sequelize");
class blog_entries extends sequelize_1.Model {
    id;
    title;
    author_id;
    cover_image;
    created_at;
    updated_at;
    // blog_entries hasMany blog_blocks via blog_entry_id
    blog_blocks;
    getBlog_blocks;
    setBlog_blocks;
    addBlog_block;
    addBlog_blocks;
    createBlog_block;
    removeBlog_block;
    removeBlog_blocks;
    hasBlog_block;
    hasBlog_blocks;
    countBlog_blocks;
    // blog_entries belongsTo users via author_id
    author;
    getAuthor;
    setAuthor;
    createAuthor;
    static initModel(sequelize) {
        return blog_entries.init({
            id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            title: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: false
            },
            author_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'users',
                    key: 'id'
                }
            },
            cover_image: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: true
            }
        }, {
            sequelize,
            tableName: 'blog_entries',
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
                    name: "author_id",
                    using: "BTREE",
                    fields: [
                        { name: "author_id" },
                    ]
                },
            ]
        });
    }
}
exports.blog_entries = blog_entries;
//# sourceMappingURL=blog_entries.js.map