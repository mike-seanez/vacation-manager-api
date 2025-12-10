import { Model, Optional } from "sequelize";
interface BlogBlockAttributes {
    id: number;
    blog_entry_id: number;
    block_type: "text" | "image";
    content?: string;
    image_url?: string;
    position: number;
}
type BlogBlockCreationAttributes = Optional<BlogBlockAttributes, "id" | "content" | "image_url">;
export declare class BlogBlock extends Model<BlogBlockAttributes, BlogBlockCreationAttributes> implements BlogBlockAttributes {
    id: number;
    blog_entry_id: number;
    block_type: "text" | "image";
    content?: string;
    image_url?: string;
    position: number;
}
export {};
//# sourceMappingURL=BlogBlock.d.ts.map