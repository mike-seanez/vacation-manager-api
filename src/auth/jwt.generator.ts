import { ConfigFileHelper } from '../config';
import jwt from 'jsonwebtoken';
import type { SignOptions } from 'jsonwebtoken';
    
export interface JwtUserData {
    uid: number;
    usr: string;
    uro: number;
    iat: number;    
}

const configFileHelper = ConfigFileHelper.getInstance();
configFileHelper.loadConfigFile();

// Read the server auth configurations from the config JSON file
const authConfigs = configFileHelper.getConfigValue().authentication.jwt;

/**
 * Simple function to get any given date in seconds since epoch
 * @returns number Seconds since the "ECMAScript epoch"
 */
export const getSecondsSinceEpoch = (date: Date) => (
    Math.floor(date.getTime() / 1000)
);

export const generateJwt = async (userData: JwtUserData) => {
    const plainToken: JwtUserData = {
        uid: userData.uid,
        usr: userData.usr,
        uro: userData.uro,
        iat: getSecondsSinceEpoch(new Date()),
    };

    const tokenSignOptions: SignOptions = {
        algorithm: authConfigs.signAlgorithm,
        // TODO: Should we add an expiration date for the token?
        // expiresIn: undefined,
    };

    // Sign the JWT asynchronously and return the resulting token as a string
    return new Promise<string>((resolve, reject) => {
        jwt.sign(plainToken, authConfigs.signKey, tokenSignOptions, (err, token) => {
            if (err) {
                reject(new Error(`Unable to sign JWT: ${err}`));
            }

            if (token) {
                // console.log(`[generateJwt] successfully generated token: ${token}`);
                resolve(token);
            } else {
                reject(new Error('Unknown error ocurred signing the token'));
            }
        });
    });
};