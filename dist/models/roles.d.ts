import * as Sequelize from 'sequelize';
import { Model, Optional } from 'sequelize';
import type { users, usersId } from './users';
export interface rolesAttributes {
    id: number;
    name: string;
    description?: string;
}
export type rolesPk = "id";
export type rolesId = roles[rolesPk];
export type rolesOptionalAttributes = "id" | "description";
export type rolesCreationAttributes = Optional<rolesAttributes, rolesOptionalAttributes>;
export declare class roles extends Model<rolesAttributes, rolesCreationAttributes> implements rolesAttributes {
    id: number;
    name: string;
    description?: string;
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
    static initModel(sequelize: Sequelize.Sequelize): typeof roles;
}
//# sourceMappingURL=roles.d.ts.map