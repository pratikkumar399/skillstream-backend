import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';

// We'll replace this with Prisma models in the next step.
const users = new Map<string, any>();
const JWT_SECRET = process.env.JWT_SECRET || 'default-secret';

export const registerHandler = async (req: Request, res: Response) => {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    if (users.has(email)) return res.status(400).json({ message: 'User already exists' });

    // Hash password and add salt to the user
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = {
        id: `${Date.now()}`,
        email,
        name: name || null,
        password: hashedPassword,
        createdAt: new Date(),
    }

    users.set(email, user);

    // send user data as response
    res.status(201).json({ id: user.id, email: user.email, name: user.name });

};

export const loginHandler = (req: Request, res: Response) => {
    
};