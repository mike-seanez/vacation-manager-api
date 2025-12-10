import { Model, Optional } from "sequelize";
interface DepartmentAttributes {
    id: number;
    name: string;
    description?: string;
}
type DepartmentCreationAttributes = Optional<DepartmentAttributes, "id">;
export declare class Department extends Model<DepartmentAttributes, DepartmentCreationAttributes> implements DepartmentAttributes {
    id: number;
    name: string;
    description?: string;
}
export {};
//# sourceMappingURL=Departament.d.ts.map