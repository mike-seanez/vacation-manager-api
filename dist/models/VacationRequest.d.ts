import { Model, Optional } from "sequelize";
interface VacationRequestAttributes {
    id: number;
    user_id: number;
    start_date: Date;
    end_date: Date;
    total_days: number;
    status: "pending" | "approved" | "denied";
    reason?: string;
    response?: string;
    reviewed_by?: number;
}
type VacationRequestCreationAttributes = Optional<VacationRequestAttributes, "id" | "status" | "response" | "reviewed_by">;
export declare class VacationRequest extends Model<VacationRequestAttributes, VacationRequestCreationAttributes> implements VacationRequestAttributes {
    id: number;
    user_id: number;
    start_date: Date;
    end_date: Date;
    total_days: number;
    status: "pending" | "approved" | "denied";
    reason?: string;
    response?: string;
    reviewed_by?: number;
}
export {};
//# sourceMappingURL=VacationRequest.d.ts.map