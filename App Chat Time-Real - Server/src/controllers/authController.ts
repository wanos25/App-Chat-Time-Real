import { Request, Response } from 'express';
import { prisma } from '../services/prisma';
import { hashPassword, comparePassword, signJWT } from '../utils/auth';


export async function register(req: Request, res: Response) {
const { username, password, displayName } = req.body;
if (!username || !password) return res.status(400).json({ message: 'invalid' });


const existing = await prisma.user.findUnique({ where: { username } });
if (existing) return res.status(409).json({ message: 'user exists' });


const hp = await hashPassword(password);
const user = await prisma.user.create({ data: { username, password: hp, displayName } });


const token = signJWT({ sub: user.id, username: user.username });
res.json({ token, user: { id: user.id, username: user.username } });
}


export async function login(req: Request, res: Response) {
const { username, password } = req.body;
if (!username || !password) return res.status(400).json({ message: 'invalid' });


const user = await prisma.user.findUnique({ where: { username } });
if (!user) return res.status(401).json({ message: 'invalid cred' });


const ok = await comparePassword(password, user.password);
if (!ok) return res.status(401).json({ message: 'invalid cred' });


const token = signJWT({ sub: user.id, username: user.username });
res.json({ token, user: { id: user.id, username: user.username } });
}