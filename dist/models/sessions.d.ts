import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { users, usersId } from './users';
export interface sessionsAttributes {
    id: number;
    user_id: number;
    jwt_token: string;
    expires_at: Date;
    active?: number;
    created_at?: Date;
}
export type sessionsPk = "id";
export type sessionsId = sessions[sessionsPk];
export type sessionsOptionalAttributes = "id" | "active" | "created_at";
export type sessionsCreationAttributes = Optional<sessionsAttributes, sessionsOptionalAttributes>;
export declare class sessions extends Model<sessionsAttributes, sessionsCreationAttributes> implements sessionsAttributes {
    id: number;
    user_id: number;
    jwt_token: string;
    expires_at: Date;
    active?: number;
    created_at?: Date;
    user: users;
    getUser: Sequelize.BelongsToGetAssociationMixin<users>;
    setUser: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
    createUser: Sequelize.BelongsToCreateAssociationMixin<users>;
    static initModel(sequelize: Sequelize.Sequelize): typeof sessions;
}
//# sourceMappingURL=sessions.d.ts.map