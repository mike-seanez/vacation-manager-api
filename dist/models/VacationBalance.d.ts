import { Model, Optional } from "sequelize";
interface VacationBalanceAttributes {
    id: number;
    user_id: number;
    year: number;
    available_days: number;
    used_days: number;
}
type VacationBalanceCreationAttributes = Optional<VacationBalanceAttributes, "id" | "used_days">;
export declare class VacationBalance extends Model<VacationBalanceAttributes, VacationBalanceCreationAttributes> implements VacationBalanceAttributes {
    id: number;
    user_id: number;
    year: number;
    available_days: number;
    used_days: number;
}
export {};
//# sourceMappingURL=VacationBalance.d.ts.map