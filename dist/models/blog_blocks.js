"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.blog_blocks = void 0;
const sequelize_1 = require("sequelize");
class blog_blocks extends sequelize_1.Model {
    id;
    blog_entry_id;
    block_type;
    content;
    image_url;
    position;
    // blog_blocks belongsTo blog_entries via blog_entry_id
    blog_entry;
    getBlog_entry;
    setBlog_entry;
    createBlog_entry;
    static initModel(sequelize) {
        return blog_blocks.init({
            id: {
                autoIncrement: true,
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                primaryKey: true
            },
            blog_entry_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: 'blog_entries',
                    key: 'id'
                }
            },
            block_type: {
                type: sequelize_1.DataTypes.BLOB,
                allowNull: false
            },
            content: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true
            },
            image_url: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: true
            },
            position: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false
            }
        }, {
            sequelize,
            tableName: 'blog_blocks',
            timestamps: false,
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
                    name: "blog_entry_id",
                    using: "BTREE",
                    fields: [
                        { name: "blog_entry_id" },
                    ]
                },
            ]
        });
    }
}
exports.blog_blocks = blog_blocks;
//# sourceMappingURL=blog_blocks.js.map