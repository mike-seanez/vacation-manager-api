import { Algorithm } from 'jsonwebtoken';
import ConfigFileHelper from './ConfigFileHelper';
interface ServerAuthenticationConfig {
    jwt: {
        algorithms: Algorithm[];
        signAlgorithm: Algorithm;
        signKey: string;
        signKeySsmParams: {
            dev: string;
            prod: string;
        };
    };
    login: {
        secretKey: string;
    };
}
interface ServerDatabaseConfig {
    'DB_HOST': string;
    'DB_NAME': string;
    'DB_PASS': string;
    'DB_PORT': string;
    'DB_USER': string;
}
interface ServerEmailConfig {
    auth: {
        pass: string;
        user: string;
    };
    forcedMailTo: string;
    host: string;
    port: number;
    secure: boolean;
}
/**
 * Interface to type the available configurations regarding S3 in the "config.json" file
 */
interface ServerS3Config {
    publicMedia: {
        bucketName: string;
        blurredImagesPoolSize: number;
        cloudFrontDistributionDomainName: string;
    };
}
interface ServerConfig {
    authentication: ServerAuthenticationConfig;
    awsRegion: string;
    database: ServerDatabaseConfig;
    email: ServerEmailConfig;
    logLevel: string;
    s3: ServerS3Config;
    serverPort: number;
}
export { ConfigFileHelper, type ServerConfig, };
//# sourceMappingURL=index.d.ts.map