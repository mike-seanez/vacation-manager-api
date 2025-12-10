"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const fs = __importStar(require("fs"));
const basePath = __dirname.split('dist')[0];
const CONFIG_FILE_PATH = `${basePath}private-config.json`;
class ConfigFileHelper {
    static configFileHelperInstance;
    loadedConfigFile;
    constructor() {
        if (!fs.existsSync(CONFIG_FILE_PATH)) {
            throw new Error(`No config file could be found at "${CONFIG_FILE_PATH}"!`);
        }
    }
    attemptConfigFileLoad() {
        try {
            const rawConfig = fs.readFileSync(CONFIG_FILE_PATH);
            return JSON.parse(rawConfig.toString());
        }
        catch (e) {
            throw new Error('Unable to load config file!');
        }
    }
    static getInstance() {
        if (!this.configFileHelperInstance) {
            this.configFileHelperInstance = new ConfigFileHelper();
        }
        return this.configFileHelperInstance;
    }
    loadConfigFile() {
        if (!this.loadedConfigFile) {
            this.loadedConfigFile = this.attemptConfigFileLoad();
        }
    }
    getConfigValue() {
        if (!this.loadedConfigFile) {
            throw new Error('Config file not loaded yet. Call loadConfigFile first');
        }
        return this.loadedConfigFile;
    }
}
exports.default = ConfigFileHelper;
//# sourceMappingURL=ConfigFileHelper.js.map