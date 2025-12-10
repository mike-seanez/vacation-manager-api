"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateJwt = exports.getSecondsSinceEpoch = void 0;
const config_1 = require("../config");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const configFileHelper = config_1.ConfigFileHelper.getInstance();
configFileHelper.loadConfigFile();
// Read the server auth configurations from the config JSON file
const authConfigs = configFileHelper.getConfigValue().authentication.jwt;
/**
 * Simple function to get any given date in seconds since epoch
 * @returns number Seconds since the "ECMAScript epoch"
 */
const getSecondsSinceEpoch = (date) => (Math.floor(date.getTime() / 1000));
exports.getSecondsSinceEpoch = getSecondsSinceEpoch;
const generateJwt = async (userData) => {
    const plainToken = {
        uid: userData.uid,
        usr: userData.usr,
        uro: userData.uro,
        iat: (0, exports.getSecondsSinceEpoch)(new Date()),
    };
    const tokenSignOptions = {
        algorithm: authConfigs.signAlgorithm,
        // TODO: Should we add an expiration date for the token?
        // expiresIn: undefined,
    };
    // Sign the JWT asynchronously and return the resulting token as a string
    return new Promise((resolve, reject) => {
        jsonwebtoken_1.default.sign(plainToken, authConfigs.signKey, tokenSignOptions, (err, token) => {
            if (err) {
                reject(new Error(`Unable to sign JWT: ${err}`));
            }
            if (token) {
                // console.log(`[generateJwt] successfully generated token: ${token}`);
                resolve(token);
            }
            else {
                reject(new Error('Unknown error ocurred signing the token'));
            }
        });
    });
};
exports.generateJwt = generateJwt;
//# sourceMappingURL=jwt.generator.js.map