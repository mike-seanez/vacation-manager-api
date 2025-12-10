import { Model, Optional } from "sequelize";
interface HolidayAttributes {
    id: number;
    date: Date;
    description?: string;
    year: number;
    created_by?: number;
}
type HolidayCreationAttributes = Optional<HolidayAttributes, "id">;
export declare class Holiday extends Model<HolidayAttributes, HolidayCreationAttributes> implements HolidayAttributes {
    id: number;
    date: Date;
    description?: string;
    year: number;
    created_by?: number;
}
export {};
//# sourceMappingURL=Holiday.d.ts.map