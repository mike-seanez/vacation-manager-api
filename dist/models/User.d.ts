import { Model, Optional } from "sequelize";
interface UserAttributes {
    id: number;
    employee_id?: string;
    full_name: string;
    birth_date?: Date;
    position?: string;
    department_id?: number;
    email: string;
    username: string;
    password: string;
    phone?: string;
    address?: string;
    join_date: Date;
    role_id: number;
    preferred_language?: "es" | "en";
    active?: boolean;
}
type UserCreationAttributes = Optional<UserAttributes, "id" | "department_id" | "phone" | "address">;
export declare class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
    id: number;
    employee_id: string;
    full_name: string;
    birth_date?: Date;
    position?: string;
    department_id?: number;
    email: string;
    username: string;
    password: string;
    phone?: string;
    address?: string;
    join_date: Date;
    role_id: number;
    preferred_language?: "es" | "en";
    active?: boolean;
}
export {};
//# sourceMappingURL=User.d.ts.map