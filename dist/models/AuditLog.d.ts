import { Model, Optional } from "sequelize";
interface AuditLogAttributes {
    id: number;
    user_id?: number;
    action: string;
    description?: string;
    ip_address?: string;
}
type AuditLogCreationAttributes = Optional<AuditLogAttributes, "id">;
export declare class AuditLog extends Model<AuditLogAttributes, AuditLogCreationAttributes> implements AuditLogAttributes {
    id: number;
    user_id?: number;
    action: string;
    description?: string;
    ip_address?: string;
}
export {};
//# sourceMappingURL=AuditLog.d.ts.map