import jwt, { JwtPayload } from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import { NextFunction, Request, Response } from 'express'

// Define user interface
interface User {
  id: string;
  username: string;
}

export const comparePasswords = (password: string, hash: string): Promise<boolean> => {
  return bcrypt.compare(password, hash)
}

export const hashPassword = (password: string): Promise<string> => {
  return bcrypt.hash(password, 5)
}

export const createJWT = (user: User): string => {
  const token = jwt.sign(
    {
      id: user.id,
      username: user.username,
    },
    process.env.JWT_SECRET || 'fallback-secret'
  )
  return token
}

export const protect = (req: Request, res: Response, next: NextFunction): void => {
  const bearer = req.headers.authorization

  if (!bearer) {
    res.status(401)
    res.send('Not authorized')
    return
  }

  const [scheme, token] = bearer.split(' ')
  if (scheme?.toLowerCase() !== 'bearer' || !token) {
    res.status(401)
    res.send('Not authorized')
    return
  }

  try {
    const secret = process.env.JWT_SECRET || 'fallback-secret'
    const payload = jwt.verify(token, secret) as string | JwtPayload
    ;(req as any).user = payload
    next()
    return
  } catch (e) {
    res.status(401)
    res.send('Not authorized')
    return
  }
}