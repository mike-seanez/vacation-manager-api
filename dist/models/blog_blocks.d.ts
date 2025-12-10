import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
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
export declare class blog_blocks extends Model<blog_blocksAttributes, blog_blocksCreationAttributes> implements blog_blocksAttributes {
    id: number;
    blog_entry_id: number;
    block_type: 'text' | 'image';
    content?: string;
    image_url?: string;
    position: number;
    blog_entry: blog_entries;
    getBlog_entry: Sequelize.BelongsToGetAssociationMixin<blog_entries>;
    setBlog_entry: Sequelize.BelongsToSetAssociationMixin<blog_entries, blog_entriesId>;
    createBlog_entry: Sequelize.BelongsToCreateAssociationMixin<blog_entries>;
    static initModel(sequelize: Sequelize.Sequelize): typeof blog_blocks;
}
//# sourceMappingURL=blog_blocks.d.ts.map