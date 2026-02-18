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
exports.loginUser = exports.encryptionKey = void 0;
const users_1 = require("../models/users");
const index_1 = require("../config/index");
const CryptoJS = __importStar(require("crypto-js"));
const bcrypt = __importStar(require("bcrypt"));
const jwt_generator_1 = require("../auth/jwt.generator");
function obfuscateKey(secret) {
    return secret.split('').reverse().join('') + 'XyZ';
}
const encryptionKey = async (req, res) => {
    const SECRET_KEY = index_1.config.authentication.login.secretKey;
    const obfuscatedKey = obfuscateKey(SECRET_KEY);
    res.json({ encryptionKey: obfuscatedKey });
};
exports.encryptionKey = encryptionKey;
const findUserByAttribute = async (attribute, usernameOrEmail) => {
    return users_1.users.findOne({
        attributes: [
            'id',
            'username',
            'password',
            'email',
            'role_id',
        ],
        where: {
            [attribute]: usernameOrEmail,
            active: 1,
        },
    });
};
const loginUser = async (req, res) => {
    const usernameOrEmail = req.body.email;
    const password = req.body.password;
    const responseContents = {};
    const responseStatus = 200;
    try {
        const userViaUsername = await findUserByAttribute('username', usernameOrEmail);
        const userViaEmail = await findUserByAttribute('email', usernameOrEmail);
        const user = userViaUsername ?? userViaEmail;
        // const user = await users.findOne({
        //     where: {
        //         email,
        //     }
        // })
        if (!user) {
            return res.status(401).json({
                error: 'User not found',
            });
        }
        const SECRET_KEY = index_1.config.authentication.login.secretKey;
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
        responseContents.JWT = await (0, jwt_generator_1.generateJwt)({
            uid: user.dataValues.id,
            usr: user.dataValues.username,
            uro: user.dataValues.role_id,
            iat: (0, jwt_generator_1.getSecondsSinceEpoch)(new Date()),
        });
        return res.status(responseStatus).json(responseContents);
    }
    catch (e) {
        console.error('POST [login/auth]', e);
        return res.status(500).json({
            error: 'Internal server error',
        });
    }
};
exports.loginUser = loginUser;
//# sourceMappingURL=login.controller.js.map