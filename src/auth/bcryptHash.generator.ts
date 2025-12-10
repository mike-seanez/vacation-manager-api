import * as bcrypt from 'bcrypt';

/**
 * The salt rounds control the number of iterations to generate a hash as a 2^x value
 */
const BCRYPT_SALT_ROUNDS = 10;

export async function generateHashFromString(value: string): Promise<string> {
    // console.log(`[hash.generator] Attempting to generate hash from string of length: "${value.length}"...`);
    const salt = await bcrypt.genSalt(BCRYPT_SALT_ROUNDS);
    return bcrypt.hash(value, salt);
}
