import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { blog_blocks, blog_blocksId } from './blog_blocks';
import type { users, usersId } from './users';

export interface blog_entriesAttributes {
  id: number;
  title: string;
  author_id: number;
  cover_image?: string;
  created_at?: Date;
  updated_at?: Date;
}

export type blog_entriesPk = "id";
export type blog_entriesId = blog_entries[blog_entriesPk];
export type blog_entriesOptionalAttributes = "id" | "cover_image" | "created_at" | "updated_at";
export type blog_entriesCreationAttributes = Optional<blog_entriesAttributes, blog_entriesOptionalAttributes>;

export class blog_entries extends Model<blog_entriesAttributes, blog_entriesCreationAttributes> implements blog_entriesAttributes {
  id!: number;
  title!: string;
  author_id!: number;
  cover_image?: string;
  created_at?: Date;
  updated_at?: Date;

  // blog_entries hasMany blog_blocks via blog_entry_id
  blog_blocks!: blog_blocks[];
  getBlog_blocks!: Sequelize.HasManyGetAssociationsMixin<blog_blocks>;
  setBlog_blocks!: Sequelize.HasManySetAssociationsMixin<blog_blocks, blog_blocksId>;
  addBlog_block!: Sequelize.HasManyAddAssociationMixin<blog_blocks, blog_blocksId>;
  addBlog_blocks!: Sequelize.HasManyAddAssociationsMixin<blog_blocks, blog_blocksId>;
  createBlog_block!: Sequelize.HasManyCreateAssociationMixin<blog_blocks>;
  removeBlog_block!: Sequelize.HasManyRemoveAssociationMixin<blog_blocks, blog_blocksId>;
  removeBlog_blocks!: Sequelize.HasManyRemoveAssociationsMixin<blog_blocks, blog_blocksId>;
  hasBlog_block!: Sequelize.HasManyHasAssociationMixin<blog_blocks, blog_blocksId>;
  hasBlog_blocks!: Sequelize.HasManyHasAssociationsMixin<blog_blocks, blog_blocksId>;
  countBlog_blocks!: Sequelize.HasManyCountAssociationsMixin;
  // blog_entries belongsTo users via author_id
  author!: users;
  getAuthor!: Sequelize.BelongsToGetAssociationMixin<users>;
  setAuthor!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createAuthor!: Sequelize.BelongsToCreateAssociationMixin<users>;

  static initModel(sequelize: Sequelize.Sequelize): typeof blog_entries {
    return blog_entries.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    author_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    cover_image: {
      type: DataTypes.STRING(255),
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
