import { Model, Optional } from "sequelize";
interface RoleAttributes {
    id: number;
    name: string;
    description?: string;
}
type RoleCreationAttributes = Optional<RoleAttributes, "id">;
export declare class Role extends Model<RoleAttributes, RoleCreationAttributes> implements RoleAttributes {
    id: number;
    name: string;
    description?: string;
}
export {};
//# sourceMappingURL=Role.d.ts.map