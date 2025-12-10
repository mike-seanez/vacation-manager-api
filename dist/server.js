"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.databaseHelper = void 0;
const express_1 = __importDefault(require("express"));
const body_parser_1 = __importDefault(require("body-parser"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const passport_1 = __importDefault(require("passport"));
const baseRouter_1 = __importDefault(require("./routes/baseRouter"));
const config_1 = require("./config");
const DatabaseHelper_1 = require("./models/DatabaseHelper");
const configFileHelper = config_1.ConfigFileHelper.getInstance();
configFileHelper.loadConfigFile();
exports.databaseHelper = new DatabaseHelper_1.DatabaseHelper();
const PORT = Number(process.env.PORT) || configFileHelper.getConfigValue().serverPort;
const app = (0, express_1.default)();
app.disable('x-powered-by');
app.use((0, cors_1.default)());
app.use((0, helmet_1.default)());
app.use(body_parser_1.default.json({ limit: '100mb' }));
app.use(body_parser_1.default.urlencoded({ limit: '100mb', extended: true }));
app.use(passport_1.default.initialize());
app.use('/', baseRouter_1.default);
app.use((req, res) => {
    res.status(404).send({ Version: 'API running in version 1.0.0' });
});
const server = app.listen(PORT, async () => {
    console.log(`Server listening in PORT: "${PORT}"`);
    try {
        await exports.databaseHelper.initDatabase();
    }
    catch (e) {
        console.error('[index][DatabaseHelper] Error al inicializar:', e);
    }
});
server.on('error', (err) => {
    console.error('[server][error]', err);
});
//# sourceMappingURL=server.js.map