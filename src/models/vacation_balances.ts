import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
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

export class vacation_balances extends Model<vacation_balancesAttributes, vacation_balancesCreationAttributes> implements vacation_balancesAttributes {
  id!: number;
  user_id!: number;
  year!: number;
  available_days!: number;
  used_days?: number;
  updated_at?: Date;

  // vacation_balances belongsTo users via user_id
  user!: users;
  getUser!: Sequelize.BelongsToGetAssociationMixin<users>;
  setUser!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createUser!: Sequelize.BelongsToCreateAssociationMixin<users>;

  static initModel(sequelize: Sequelize.Sequelize): typeof vacation_balances {
    return vacation_balances.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    available_days: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    used_days: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0
    }
  }, {
    sequelize,
    tableName: 'vacation_balances',
    timestamps: true,
    createdAt: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id" },
        ]
      },
      {
        name: "user_id",
        using: "BTREE",
        fields: [
          { name: "user_id" },
        ]
      },
    ]
  });
  }
}
