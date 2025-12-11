import { Algorithm } from 'jsonwebtoken';
import "dotenv/config";
export interface ServerAuthenticationConfig {
    jwt: {
        algorithms: Algorithm[];
        signAlgorithm: Algorithm;
        signKey: string;
    };
    login: {
        secretKey: string;
    };
}
export interface ServerDatabaseConfig {
    DB_HOST: string;
    DB_NAME: string;
    DB_PASS: string;
    DB_PORT: string;
    DB_USER: string;
}
export interface ServerEmailConfig {
    auth: {
        pass: string;
        user: string;
    };
    forcedMailTo: string;
    host: string;
    port: number;
    secure: boolean;
}
export interface ServerS3Config {
    publicMedia: {
        bucketName: string;
        blurredImagesPoolSize: number;
        cloudFrontDistributionDomainName: string;
    };
}
export interface ServerConfig {
    authentication: ServerAuthenticationConfig;
    awsRegion: string;
    database: ServerDatabaseConfig;
    email: ServerEmailConfig;
    logLevel: string;
    s3: ServerS3Config;
    serverPort: number;
}
export declare const config: ServerConfig;
//# sourceMappingURL=index.d.ts.map