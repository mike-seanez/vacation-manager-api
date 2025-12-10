import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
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

export class audit_log extends Model<audit_logAttributes, audit_logCreationAttributes> implements audit_logAttributes {
  id!: number;
  user_id?: number;
  action?: string;
  description?: string;
  ip_address?: string;
  created_at?: Date;

  // audit_log belongsTo users via user_id
  user!: users;
  getUser!: Sequelize.BelongsToGetAssociationMixin<users>;
  setUser!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createUser!: Sequelize.BelongsToCreateAssociationMixin<users>;

  static initModel(sequelize: Sequelize.Sequelize): typeof audit_log {
    return audit_log.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    action: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    ip_address: {
      type: DataTypes.STRING(45),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'audit_log',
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
