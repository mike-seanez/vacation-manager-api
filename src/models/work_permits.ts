import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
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

export class work_permits extends Model<work_permitsAttributes, work_permitsCreationAttributes> implements work_permitsAttributes {
  id!: number;
  user_id!: number;
  permit_date!: string;
  start_time!: string;
  end_time!: string;
  reason?: string;
  status?: 'pending' | 'approved' | 'denied';
  reviewed_by?: number;
  created_at?: Date;
  updated_at?: Date;

  // work_permits belongsTo users via user_id
  user!: users;
  getUser!: Sequelize.BelongsToGetAssociationMixin<users>;
  setUser!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createUser!: Sequelize.BelongsToCreateAssociationMixin<users>;
  // work_permits belongsTo users via reviewed_by
  reviewed_by_user!: users;
  getReviewed_by_user!: Sequelize.BelongsToGetAssociationMixin<users>;
  setReviewed_by_user!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createReviewed_by_user!: Sequelize.BelongsToCreateAssociationMixin<users>;

  static initModel(sequelize: Sequelize.Sequelize): typeof work_permits {
    return work_permits.init({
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
    permit_date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    start_time: {
      type: DataTypes.TIME,
      allowNull: false
    },
    end_time: {
      type: DataTypes.TIME,
      allowNull: false
    },
    reason: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM('pending','approved','denied'),
      allowNull: true,
      defaultValue: "pending"
    },
    reviewed_by: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id'
      }
    }
  }, {
    sequelize,
    tableName: 'work_permits',
    timestamps: true,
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
      {
        name: "reviewed_by",
        using: "BTREE",
        fields: [
          { name: "reviewed_by" },
        ]
      },
    ]
  });
  }
}
