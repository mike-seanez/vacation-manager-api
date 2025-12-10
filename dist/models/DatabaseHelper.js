"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseHelper = void 0;
/* eslint-disable import/prefer-default-export,no-underscore-dangle */
const sequelize_1 = require("sequelize");
const config_1 = require("../config");
const init_models_1 = require("./init-models");
const configFileHelper = config_1.ConfigFileHelper.getInstance();
configFileHelper.loadConfigFile();
// DB Constants
const { DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASS, } = configFileHelper.getConfigValue().database;
class DatabaseHelper {
    _isInitialized;
    _sequelize;
    get isInitialized() {
        return this._isInitialized;
    }
    get sequelize() {
        return this._sequelize;
    }
    constructor() {
        this._isInitialized = false;
    }
    createSequelizeInstance() {
        console.log(`[DatabaseHelper][createSequelizeInstance] DB_HOST: ${DB_HOST}, DB_PORT: ${DB_PORT}, DB_NAME: ${DB_NAME}, DB_USER: ${DB_USER}, DB_PASS: ${DB_PASS}`);
        return new sequelize_1.Sequelize({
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
    async initDatabase() {
        console.log('[DatabaseHelper][initDatabase] Starting...');
        try {
            if (!this._isInitialized) {
                this._sequelize = this.createSequelizeInstance();
                await this._sequelize.authenticate();
                (0, init_models_1.initModels)(this._sequelize);
                this._isInitialized = true;
                console.log('[DatabaseHelper][initDatabase] Initialized!');
            }
        }
        catch (e) {
            console.error(`Error initializing DB: ${e.stack}`);
        }
    }
}
exports.DatabaseHelper = DatabaseHelper;
//# sourceMappingURL=DatabaseHelper.js.map