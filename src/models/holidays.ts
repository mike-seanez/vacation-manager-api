import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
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

export class holidays extends Model<holidaysAttributes, holidaysCreationAttributes> implements holidaysAttributes {
  id!: number;
  date!: string;
  description?: string;
  year!: number;
  created_by?: number;
  created_at?: Date;

  // holidays belongsTo users via created_by
  created_by_user!: users;
  getCreated_by_user!: Sequelize.BelongsToGetAssociationMixin<users>;
  setCreated_by_user!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createCreated_by_user!: Sequelize.BelongsToCreateAssociationMixin<users>;

  static initModel(sequelize: Sequelize.Sequelize): typeof holidays {
    return holidays.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    description: {
      type: DataTypes.STRING(150),
      allowNull: true
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    created_by: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id'
      }
    }
  }, {
    sequelize,
    tableName: 'holidays',
    timestamps: true,
    updatedAt: false,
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
        name: "created_by",
        using: "BTREE",
        fields: [
          { name: "created_by" },
        ]
      },
    ]
  });
  }
}
