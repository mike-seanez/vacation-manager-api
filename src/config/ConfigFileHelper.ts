import * as fs from 'fs';
import { ServerConfig } from '.';

const basePath = __dirname.split('dist')[0];
const CONFIG_FILE_PATH = `${basePath}private-config.json`;

export default class ConfigFileHelper {
    private static configFileHelperInstance: ConfigFileHelper;

    private loadedConfigFile?: ServerConfig;

    private constructor() {
        if (!fs.existsSync(CONFIG_FILE_PATH)) {
            throw new Error(`No config file could be found at "${CONFIG_FILE_PATH}"!`);
        }
    }

    protected attemptConfigFileLoad(): ServerConfig {
        try {
            const rawConfig = fs.readFileSync(CONFIG_FILE_PATH);
            return JSON.parse(rawConfig.toString());
        } catch (e) {
            throw new Error('Unable to load config file!');
        }
    }

    public static getInstance(): ConfigFileHelper {
        if (!this.configFileHelperInstance) {
            this.configFileHelperInstance = new ConfigFileHelper();
        }
        return this.configFileHelperInstance;
    }

    public loadConfigFile(): void {
        if (!this.loadedConfigFile) {
            this.loadedConfigFile = this.attemptConfigFileLoad();
        }
    }

    public getConfigValue(): ServerConfig {
        if (!this.loadedConfigFile) {
            throw new Error('Config file not loaded yet. Call loadConfigFile first');
        }

        return this.loadedConfigFile;
    }
}
