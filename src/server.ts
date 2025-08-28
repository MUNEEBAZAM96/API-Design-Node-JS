import express, { Request, Response, NextFunction } from 'express'
import router from './router'
import morgan from 'morgan'
import cors from 'cors'
import { protect } from './modules/auth'
import { createNewUser, signin } from './handlers/user'
import prisma from './db'
import path from 'path'
import { body, validationResult } from "express-validator";


const app = express()

// Middleware
app.use(cors())
app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({extended: true}))

// Serve static files
app.use(express.static(path.join(__dirname, '../public')))

// Root route
app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'API Server is running!' })
})

// Health check route (for Render deployment)
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ 
    status: "OK", 
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Auth routes (public)
app.post('/user', createNewUser)
app.post('/signin', signin)

// Protected user routes
app.get('/user', protect, async (req: Request, res: Response) => {
  try {
    const payload: any = (req as any).user
    if (!payload?.id) {
      return res.status(400).json({ error: 'Invalid token' })
    }
    
    const user = await prisma.user.findUnique({
      where: { id: payload.id },
      select: { id: true, username: true }
    })
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }
    
    res.json({ user })
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

app.get('/user/:id', protect, async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.params.id },
      select: { id: true, username: true }
    })
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }
    
    res.json({ user })
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

// Add missing /users route
app.get('/users', protect, async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, username: true, createdAt: true }
    })
    
    res.json({ users })
  } catch (error) {
    res.status(500).json({ error: 'Server error' })
  }
})

// Protected API routes
app.use('/api', protect, router)

export default app