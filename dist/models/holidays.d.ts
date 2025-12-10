import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { users, usersId } from './users';
export interface holidaysAttributes {
    id: number;
    date: string;
    description?: string;
    year: number;
    created_by?: number;
    created_at?: Date;
}
export type holidaysPk = "id";
export type holidaysId = holidays[holidaysPk];
export type holidaysOptionalAttributes = "id" | "description" | "created_by" | "created_at";
export type holidaysCreationAttributes = Optional<holidaysAttributes, holidaysOptionalAttributes>;
export declare class holidays extends Model<holidaysAttributes, holidaysCreationAttributes> implements holidaysAttributes {
    id: number;
    date: string;
    description?: string;
    year: number;
    created_by?: number;
    created_at?: Date;
    created_by_user: users;
    getCreated_by_user: Sequelize.BelongsToGetAssociationMixin<users>;
    setCreated_by_user: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
    createCreated_by_user: Sequelize.BelongsToCreateAssociationMixin<users>;
    static initModel(sequelize: Sequelize.Sequelize): typeof holidays;
}
//# sourceMappingURL=holidays.d.ts.map