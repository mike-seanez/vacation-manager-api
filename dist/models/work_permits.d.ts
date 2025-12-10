import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { users, usersId } from './users';
export interface work_permitsAttributes {
    id: number;
    user_id: number;
    permit_date: string;
    start_time: string;
    end_time: string;
    reason?: string;
    status?: 'pending' | 'approved' | 'denied';
    reviewed_by?: number;
    created_at?: Date;
    updated_at?: Date;
}
export type work_permitsPk = "id";
export type work_permitsId = work_permits[work_permitsPk];
export type work_permitsOptionalAttributes = "id" | "reason" | "status" | "reviewed_by" | "created_at" | "updated_at";
export type work_permitsCreationAttributes = Optional<work_permitsAttributes, work_permitsOptionalAttributes>;
export declare class work_permits extends Model<work_permitsAttributes, work_permitsCreationAttributes> implements work_permitsAttributes {
    id: number;
    user_id: number;
    permit_date: string;
    start_time: string;
    end_time: string;
    reason?: string;
    status?: 'pending' | 'approved' | 'denied';
    reviewed_by?: number;
    created_at?: Date;
    updated_at?: Date;
    user: users;
    getUser: Sequelize.BelongsToGetAssociationMixin<users>;
    setUser: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
    createUser: Sequelize.BelongsToCreateAssociationMixin<users>;
    reviewed_by_user: users;
    getReviewed_by_user: Sequelize.BelongsToGetAssociationMixin<users>;
    setReviewed_by_user: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
    createReviewed_by_user: Sequelize.BelongsToCreateAssociationMixin<users>;
    static initModel(sequelize: Sequelize.Sequelize): typeof work_permits;
}
//# sourceMappingURL=work_permits.d.ts.map