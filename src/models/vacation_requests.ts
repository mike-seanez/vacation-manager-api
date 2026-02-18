import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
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

export class vacation_requests extends Model<vacation_requestsAttributes, vacation_requestsCreationAttributes> implements vacation_requestsAttributes {
  id!: number;
  user_id!: number;
  start_date!: string;
  end_date!: string;
  total_days!: number;
  status?: 'pending' | 'approved' | 'denied';
  reason?: string;
  response?: string;
  reviewed_by?: number;
  created_at?: Date;
  updated_at?: Date;

  // vacation_requests belongsTo users via user_id
  user!: users;
  getUser!: Sequelize.BelongsToGetAssociationMixin<users>;
  setUser!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createUser!: Sequelize.BelongsToCreateAssociationMixin<users>;
  // vacation_requests belongsTo users via reviewed_by
  reviewed_by_user!: users;
  getReviewed_by_user!: Sequelize.BelongsToGetAssociationMixin<users>;
  setReviewed_by_user!: Sequelize.BelongsToSetAssociationMixin<users, usersId>;
  createReviewed_by_user!: Sequelize.BelongsToCreateAssociationMixin<users>;

  static initModel(sequelize: Sequelize.Sequelize): typeof vacation_requests {
    return vacation_requests.init({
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
    start_date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    end_date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    total_days: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('pending','approved','denied'),
      allowNull: true,
      defaultValue: "pending"
    },
    reason: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    response: {
      type: DataTypes.TEXT,
      allowNull: true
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
    tableName: 'vacation_requests',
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
