import { Request, Response } from "express";
import { users } from "../models/users";
import { ConfigFileHelper } from '../config';
import * as CryptoJS from 'crypto-js';
import * as bcrypt from 'bcrypt';
import { generateJwt, getSecondsSinceEpoch } from '../auth/jwt.generator';

interface AuthResponse {
    JWT?: string;
}


const configFileHelper = ConfigFileHelper.getInstance();
configFileHelper.loadConfigFile();

function obfuscateKey(secret: string) {
    return secret.split('').reverse().join('') + 'XyZ';
}

export const encryptionKey = async (req: Request, res: Response) => {
    const SECRET_KEY = configFileHelper.getConfigValue().authentication.login.secretKey;
    const obfuscatedKey = obfuscateKey(SECRET_KEY);
    res.json({ encryptionKey: obfuscatedKey });
};

export const loginUser = async (req: Request, res: Response) => {
    const email = req.body.email as string;
    const password = req.body.password as string;
    const responseContents: AuthResponse = {};
    const responseStatus = 200;

    try {
        const user = await users.findOne({
            where: {
                email,
            }
        })

        if (!user) {
            return res.status(401).json({
                error: 'User not found',
            });
        }

        const SECRET_KEY = configFileHelper.getConfigValue().authentication.login.secretKey;
        const passwordBytes = CryptoJS.AES.decrypt(password, SECRET_KEY);
        const decryptedPassword = passwordBytes.toString(CryptoJS.enc.Utf8);
        if (!decryptedPassword || !user.dataValues.password) {
            console.log('No se pudo desencriptar la contraseña');
            return res.status(401).json({
                error: 'Invalid credentials',
            });
        }

        const isPasswordValid = await bcrypt.compare(decryptedPassword, user.dataValues.password);
        if (!isPasswordValid) {
            return res.status(401).json({
                error: 'Invalid credentials',
            });
        }

        responseContents.JWT = await generateJwt({
            uid: user.dataValues.id,
            usr: user.dataValues.username,
            uro: user.dataValues.role_id,
            iat: getSecondsSinceEpoch(new Date()),
        });
        console.log('responseCont ', responseContents);
        return res.status(responseStatus).json(responseContents);

    } catch (e) {
        console.error('POST [login/auth]', e);
        return res.status(500).json({
            error: 'Internal server error',
        });
    }
};