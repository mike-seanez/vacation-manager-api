export interface JwtUserData {
    uid: number;
    usr: string;
    uro: number;
    iat: number;
}
/**
 * Simple function to get any given date in seconds since epoch
 * @returns number Seconds since the "ECMAScript epoch"
 */
export declare const getSecondsSinceEpoch: (date: Date) => number;
export declare const generateJwt: (userData: JwtUserData) => Promise<string>;
//# sourceMappingURL=jwt.generator.d.ts.map