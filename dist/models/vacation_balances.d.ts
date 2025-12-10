import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { users, usersId } from './users';
export interface vacation_balancesAttributes {
    id: number;
    user_id: number;
    year: number;
    available_days: number;
    used_days?: number;
    updated_at?: Date;
}
export type vacation_balancesPk = "id";
export type vacation_balancesId = vacation_balances[vacation_balancesPk];
export type vacation_balancesOptionalAttributes = "id" | "used_days" | "updated_at";
export type vacation_balancesCreationAttributes = Optional<vacation_balancesAttributes, vacation_balancesOptionalAttributes>;
export declare class vacation_balances extends Model<vacation_balancesAttributes, vacation_balancesCreationAttributes> implements vacation_balancesAttributes {
    id: number;
    user_id: number;
    year: number;
    available_days: number;
    used_days?: number;
    updated_at?: Date;
    user: users;
    getUser: Sequelize.BelongsToGetAssociationMixin<users>;
    setUser: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
    createUser: Sequelize.BelongsToCreateAssociationMixin<users>;
    static initModel(sequelize: Sequelize.Sequelize): typeof vacation_balances;
}
//# sourceMappingURL=vacation_balances.d.ts.map