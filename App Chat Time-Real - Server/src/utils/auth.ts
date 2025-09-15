import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';


const JWT_SECRET = process.env.JWT_SECRET || 'secret';


export function signJWT(payload: object, opts?: jwt.SignOptions) {
return jwt.sign(payload, JWT_SECRET, { ...(opts || {}) });
}


export function verifyJWT(token: string) {
const p = jwt.verify(token, JWT_SECRET) as any;
return p;
}


export async function hashPassword(password: string) {
return bcrypt.hash(password, 10);
}


export async function comparePassword(password: string, hash: string) {
return bcrypt.compare(password, hash);
}