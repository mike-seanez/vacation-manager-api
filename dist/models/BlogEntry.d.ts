import { Model, Optional } from "sequelize";
interface BlogEntryAttributes {
    id: number;
    title: string;
    cover_image?: string;
    author_id: number;
    created_at?: Date;
    updated_at?: Date;
}
type BlogEntryCreationAttributes = Optional<BlogEntryAttributes, "id" | "cover_image" | "created_at" | "updated_at">;
export declare class BlogEntry extends Model<BlogEntryAttributes, BlogEntryCreationAttributes> implements BlogEntryAttributes {
    id: number;
    title: string;
    cover_image?: string;
    author_id: number;
    readonly created_at: Date;
    readonly updated_at: Date;
}
export {};
//# sourceMappingURL=BlogEntry.d.ts.map