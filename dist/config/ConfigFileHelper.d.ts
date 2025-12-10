import { ServerConfig } from '.';
export default class ConfigFileHelper {
    private static configFileHelperInstance;
    private loadedConfigFile?;
    private constructor();
    protected attemptConfigFileLoad(): ServerConfig;
    static getInstance(): ConfigFileHelper;
    loadConfigFile(): void;
    getConfigValue(): ServerConfig;
}
//# sourceMappingURL=ConfigFileHelper.d.ts.map