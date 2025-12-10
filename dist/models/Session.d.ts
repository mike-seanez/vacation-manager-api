import { Model, Optional } from "sequelize";
interface SessionAttributes {
    id: number;
    user_id: number;
    jwt_token: string;
    expires_at: Date;
    active: boolean;
}
type SessionCreationAttributes = Optional<SessionAttributes, "id" | "active">;
export declare class Session extends Model<SessionAttributes, SessionCreationAttributes> implements SessionAttributes {
    id: number;
    user_id: number;
    jwt_token: string;
    expires_at: Date;
    active: boolean;
}
export {};
//# sourceMappingURL=Session.d.ts.map