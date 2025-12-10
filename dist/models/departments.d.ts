import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { users, usersId } from './users';
export interface departmentsAttributes {
    id: number;
    name: string;
    description?: string;
    created_at?: Date;
}
export type departmentsPk = "id";
export type departmentsId = departments[departmentsPk];
export type departmentsOptionalAttributes = "id" | "description" | "created_at";
export type departmentsCreationAttributes = Optional<departmentsAttributes, departmentsOptionalAttributes>;
export declare class departments extends Model<departmentsAttributes, departmentsCreationAttributes> implements departmentsAttributes {
    id: number;
    name: string;
    description?: string;
    created_at?: Date;
    users: users[];
    getUsers: Sequelize.HasManyGetAssociationsMixin<users>;
    setUsers: Sequelize.HasManySetAssociationsMixin<users, usersId>;
    addUser: Sequelize.HasManyAddAssociationMixin<users, usersId>;
    addUsers: Sequelize.HasManyAddAssociationsMixin<users, usersId>;
    createUser: Sequelize.HasManyCreateAssociationMixin<users>;
    removeUser: Sequelize.HasManyRemoveAssociationMixin<users, usersId>;
    removeUsers: Sequelize.HasManyRemoveAssociationsMixin<users, usersId>;
    hasUser: Sequelize.HasManyHasAssociationMixin<users, usersId>;
    hasUsers: Sequelize.HasManyHasAssociationsMixin<users, usersId>;
    countUsers: Sequelize.HasManyCountAssociationsMixin;
    static initModel(sequelize: Sequelize.Sequelize): typeof departments;
}
//# sourceMappingURL=departments.d.ts.map