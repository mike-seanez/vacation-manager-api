"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
require("dotenv/config");
exports.config = {
    authentication: {
        jwt: {
            algorithms: ["HS256"],
            signAlgorithm: "HS256",
            signKey: process.env.JWT_SIGN_KEY || "",
        },
        login: {
            secretKey: process.env.LOGIN_SECRET_KEY || "",
        },
    },
    awsRegion: process.env.AWS_REGION || "us-east-1",
    database: {
        DB_HOST: process.env.DB_HOST || "",
        DB_NAME: process.env.DB_NAME || "",
        DB_PASS: process.env.DB_PASS || "",
        DB_PORT: process.env.DB_PORT || "3306",
        DB_USER: process.env.DB_USER || "",
    },
    email: {
        auth: {
            user: process.env.EMAIL_USER || "",
            pass: process.env.EMAIL_PASS || "",
        },
        forcedMailTo: process.env.EMAIL_FORCED_TO || "",
        host: process.env.EMAIL_HOST || "",
        port: Number(process.env.EMAIL_PORT || 587),
        secure: process.env.EMAIL_SECURE === "true",
    },
    logLevel: process.env.LOG_LEVEL || "info",
    s3: {
        publicMedia: {
            bucketName: process.env.S3_BUCKET_PUBLIC || "",
            blurredImagesPoolSize: Number(process.env.S3_BLUR_POOL || 20),
            cloudFrontDistributionDomainName: process.env.S3_CLOUDFRONT_DOMAIN || "",
        },
    },
    serverPort: Number(process.env.SERVER_PORT || 3000),
};
//# sourceMappingURL=index.js.map