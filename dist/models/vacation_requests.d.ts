import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { users, usersId } from './users';
export interface vacation_requestsAttributes {
    id: number;
    user_id: number;
    start_date: string;
    end_date: string;
    total_days: number;
    status?: 'pending' | 'approved' | 'denied' | 'preapproved';
    reason?: string;
    response?: string;
    reviewed_by?: number;
    created_at?: Date;
    updated_at?: Date;
}
export type vacation_requestsPk = "id";
export type vacation_requestsId = vacation_requests[vacation_requestsPk];
export type vacation_requestsOptionalAttributes = "id" | "status" | "reason" | "response" | "reviewed_by" | "created_at" | "updated_at";
export type vacation_requestsCreationAttributes = Optional<vacation_requestsAttributes, vacation_requestsOptionalAttributes>;
export declare class vacation_requests extends Model<vacation_requestsAttributes, vacation_requestsCreationAttributes> implements vacation_requestsAttributes {
    id: number;
    user_id: number;
    start_date: string;
    end_date: string;
    total_days: number;
    status?: 'pending' | 'approved' | 'denied';
    reason?: string;
    response?: string;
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
    static initModel(sequelize: Sequelize.Sequelize): typeof vacation_requests;
}
//# sourceMappingURL=vacation_requests.d.ts.map