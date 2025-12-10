/* eslint-disable import/prefer-default-export,no-underscore-dangle */
import { Sequelize } from 'sequelize';
import { ConfigFileHelper } from '../config';
import { initModels } from './init-models';

const configFileHelper = ConfigFileHelper.getInstance();
configFileHelper.loadConfigFile();

// DB Constants
const {
    DB_HOST,
    DB_PORT,
    DB_NAME,
    DB_USER,
    DB_PASS,
} = configFileHelper.getConfigValue().database;

export class DatabaseHelper {
    private _isInitialized: boolean;

    private _sequelize?: Sequelize;

    get isInitialized(): boolean {
        return this._isInitialized;
    }

    get sequelize(): Sequelize {
        return this._sequelize as Sequelize;
    }

    constructor() {
        this._isInitialized = false;
    }

    private createSequelizeInstance(): Sequelize {
        console.log(`[DatabaseHelper][createSequelizeInstance] DB_HOST: ${DB_HOST}, DB_PORT: ${DB_PORT}, DB_NAME: ${DB_NAME}, DB_USER: ${DB_USER}, DB_PASS: ${DB_PASS}`);
        return new Sequelize({
            host: DB_HOST,
            port: Number.parseInt(DB_PORT, 10),
            database: DB_NAME,
            username: DB_USER,
            password: DB_PASS,
            dialect: 'mysql',
            pool: {
                max: 40, // Máximo de conexiones simultáneas
                min: 0,
                acquire: 30000, // Esperar hasta 30s antes de fallar
                idle: 10000, // Tiempo antes de cerrar una conexión inactiva
            },
            logging: false, // Desactiva logs de Sequelize
            define: {
                timestamps: true,
                underscored: true,
                createdAt: 'created_at',
                updatedAt: 'updated_at',
            },
        });
    }

    public async initDatabase(): Promise<void> {
        console.log('[DatabaseHelper][initDatabase] Starting...');
        try {
            if (!this._isInitialized) {
                this._sequelize = this.createSequelizeInstance();
                await this._sequelize.authenticate();
                initModels(this._sequelize);
                this._isInitialized = true;
                console.log('[DatabaseHelper][initDatabase] Initialized!');
            }
        } catch (e) {
            console.error(`Error initializing DB: ${(e as Error).stack}`);
        }
    }

}
