import prisma from '../db'
import { comparePasswords, createJWT, hashPassword } from '../modules/auth'
import type { Request, Response } from 'express';

export const createNewUser = async (req: Request, res: Response) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required.' });
  }
  const user = await prisma.user.create({
    data: {
      username,
      password: await hashPassword(password)
    }
  });
  const token = createJWT(user);
  res.json({ token });
}

export const signin = async (req: Request, res: Response) => {
  const user = await prisma.user.findUnique({
    where: {
      username: req.body.username
    }
  })

  if (!user) {
    res.status(401)
    res.json({ message: 'nope' })
    return
  }

  const isValid = await comparePasswords(req.body.password, user.password)

  if (!isValid) {
    res.status(401)
    res.json({ message: 'nope' })
    return
  }

  const token = createJWT(user)
  res.json({ token })
}