import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { users, usersId } from './users';
export interface audit_logAttributes {
    id: number;
    user_id?: number;
    action?: string;
    description?: string;
    ip_address?: string;
    created_at?: Date;
}
export type audit_logPk = "id";
export type audit_logId = audit_log[audit_logPk];
export type audit_logOptionalAttributes = "id" | "user_id" | "action" | "description" | "ip_address" | "created_at";
export type audit_logCreationAttributes = Optional<audit_logAttributes, audit_logOptionalAttributes>;
export declare class audit_log extends Model<audit_logAttributes, audit_logCreationAttributes> implements audit_logAttributes {
    id: number;
    user_id?: number;
    action?: string;
    description?: string;
    ip_address?: string;
    created_at?: Date;
    user: users;
    getUser: Sequelize.BelongsToGetAssociationMixin<users>;
    setUser: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
    createUser: Sequelize.BelongsToCreateAssociationMixin<users>;
    static initModel(sequelize: Sequelize.Sequelize): typeof audit_log;
}
//# sourceMappingURL=audit_log.d.ts.map