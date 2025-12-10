import { Sequelize } from 'sequelize';
export declare class DatabaseHelper {
    private _isInitialized;
    private _sequelize?;
    get isInitialized(): boolean;
    get sequelize(): Sequelize;
    constructor();
    private createSequelizeInstance;
    initDatabase(): Promise<void>;
}
//# sourceMappingURL=DatabaseHelper.d.ts.map