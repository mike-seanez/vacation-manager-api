import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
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
export declare class blog_entries extends Model<blog_entriesAttributes, blog_entriesCreationAttributes> implements blog_entriesAttributes {
    id: number;
    title: string;
    author_id: number;
    cover_image?: string;
    created_at?: Date;
    updated_at?: Date;
    blog_blocks: blog_blocks[];
    getBlog_blocks: Sequelize.HasManyGetAssociationsMixin<blog_blocks>;
    setBlog_blocks: Sequelize.HasManySetAssociationsMixin<blog_blocks, blog_blocksId>;
    addBlog_block: Sequelize.HasManyAddAssociationMixin<blog_blocks, blog_blocksId>;
    addBlog_blocks: Sequelize.HasManyAddAssociationsMixin<blog_blocks, blog_blocksId>;
    createBlog_block: Sequelize.HasManyCreateAssociationMixin<blog_blocks>;
    removeBlog_block: Sequelize.HasManyRemoveAssociationMixin<blog_blocks, blog_blocksId>;
    removeBlog_blocks: Sequelize.HasManyRemoveAssociationsMixin<blog_blocks, blog_blocksId>;
    hasBlog_block: Sequelize.HasManyHasAssociationMixin<blog_blocks, blog_blocksId>;
    hasBlog_blocks: Sequelize.HasManyHasAssociationsMixin<blog_blocks, blog_blocksId>;
    countBlog_blocks: Sequelize.HasManyCountAssociationsMixin;
    author: users;
    getAuthor: Sequelize.BelongsToGetAssociationMixin<users>;
    setAuthor: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
    createAuthor: Sequelize.BelongsToCreateAssociationMixin<users>;
    static initModel(sequelize: Sequelize.Sequelize): typeof blog_entries;
}
//# sourceMappingURL=blog_entries.d.ts.map