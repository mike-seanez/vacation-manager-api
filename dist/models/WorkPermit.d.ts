import { Model, Optional } from "sequelize";
interface WorkPermitAttributes {
    id: number;
    user_id: number;
    permit_date: Date;
    start_time: string;
    end_time: string;
    reason?: string;
    status: "pending" | "approved" | "denied";
    reviewed_by?: number;
}
type WorkPermitCreationAttributes = Optional<WorkPermitAttributes, "id" | "status" | "reason" | "reviewed_by">;
export declare class WorkPermit extends Model<WorkPermitAttributes, WorkPermitCreationAttributes> implements WorkPermitAttributes {
    id: number;
    user_id: number;
    permit_date: Date;
    start_time: string;
    end_time: string;
    reason?: string;
    status: "pending" | "approved" | "denied";
    reviewed_by?: number;
}
export {};
//# sourceMappingURL=WorkPermit.d.ts.map