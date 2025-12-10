import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { blog_entries, blog_entriesId } from './blog_entries';

export interface blog_blocksAttributes {
  id: number;
  blog_entry_id: number;
  block_type: 'text' | 'image';
  content?: string;
  image_url?: string;
  position: number;
}

export type blog_blocksPk = "id";
export type blog_blocksId = blog_blocks[blog_blocksPk];
export type blog_blocksOptionalAttributes = "id" | "content" | "image_url";
export type blog_blocksCreationAttributes = Optional<blog_blocksAttributes, blog_blocksOptionalAttributes>;

export class blog_blocks extends Model<blog_blocksAttributes, blog_blocksCreationAttributes> implements blog_blocksAttributes {
  id!: number;
  blog_entry_id!: number;
  block_type!: 'text' | 'image';
  content?: string;
  image_url?: string;
  position!: number;

  // blog_blocks belongsTo blog_entries via blog_entry_id
  blog_entry!: blog_entries;
  getBlog_entry!: Sequelize.BelongsToGetAssociationMixin<blog_entries>;
  setBlog_entry!: Sequelize.BelongsToSetAssociationMixin<blog_entries, blog_entriesId>;
  createBlog_entry!: Sequelize.BelongsToCreateAssociationMixin<blog_entries>;

  static initModel(sequelize: Sequelize.Sequelize): typeof blog_blocks {
    return blog_blocks.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    blog_entry_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'blog_entries',
        key: 'id'
      }
    },
    block_type: {
      type: DataTypes.BLOB,
      allowNull: false
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    image_url: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    position: {
      type: DataTypes.INTEGER,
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
