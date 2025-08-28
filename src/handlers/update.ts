import type { Request, Response } from 'express'
import prisma from '../db'

export const getOneUpdate = async (req: Request, res: Response) => {
  try {
    const userId: string | undefined = (req as any)?.user?.id
    if (!userId) return res.status(401).json({ message: 'Not authorized' })

    const update = await prisma.update.findFirst({
      where: { id: req.params.id, product: { belongsToId: userId } }
    })

    if (!update) return res.status(404).json({ message: 'Update not found' })
    res.json({ data: update })
  } catch (error) {
    console.error('Error getting update:', error)
    res.status(500).json({ message: 'Error getting update' })
  }
}

export const getUpdates = async (req: Request, res: Response) => {
  try {
    const userId: string | undefined = (req as any)?.user?.id
    if (!userId) return res.status(401).json({ message: 'Not authorized' })

    const updates = await prisma.update.findMany({
      where: { product: { belongsToId: userId } },
      orderBy: { createdAt: 'desc' }
    })

    res.json({ data: updates })
  } catch (error) {
    console.error('Error getting updates:', error)
    res.status(500).json({ message: 'Error getting updates' })
  }
}

export const createUpdate = async (req: Request, res: Response) => {
  try {
    const userId: string | undefined = (req as any)?.user?.id
    if (!userId) return res.status(401).json({ message: 'Not authorized' })

    const { title, body, status, version, productId } = req.body as {
      title?: string; body?: string; status?: string; version?: string; productId?: string
    }

    if (!title || !body || !productId) {
      return res.status(400).json({ message: 'title, body and productId are required' })
    }

    // ensure product belongs to user
    const product = await prisma.product.findFirst({ where: { id: productId, belongsToId: userId } })
    if (!product) return res.status(403).json({ message: 'Product not found or not owned by user' })

    const update = await prisma.update.create({
      data: {
        title, body, status: status ?? 'IN_PROGRESS', version,
        productId: product.id
      }
    })

    res.json({ data: update })
  } catch (error) {
    console.error('Error creating update:', error)
    res.status(500).json({ message: 'Error creating update' })
  }
}

export const updateUpdate = async (req: Request, res: Response) => {
  try {
    const userId: string | undefined = (req as any)?.user?.id
    if (!userId) return res.status(401).json({ message: 'Not authorized' })

    const existing = await prisma.update.findFirst({
      where: { id: req.params.id, product: { belongsToId: userId } }
    })
    if (!existing) return res.status(404).json({ message: 'Update not found' })

    const { title, body, status, version } = req.body as {
      title?: string; body?: string; status?: string; version?: string
    }

    const updated = await prisma.update.update({
      where: { id: existing.id },
      data: { title, body, status, version }
    })

    res.json({ data: updated })
  } catch (error) {
    console.error('Error updating update:', error)
    res.status(500).json({ message: 'Error updating update' })
  }
}

export const deleteUpdate = async (req: Request, res: Response) => {
  try {
    const userId: string | undefined = (req as any)?.user?.id
    if (!userId) return res.status(401).json({ message: 'Not authorized' })

    const existing = await prisma.update.findFirst({
      where: { id: req.params.id, product: { belongsToId: userId } }
    })
    if (!existing) return res.status(404).json({ message: 'Update not found' })

    const deleted = await prisma.update.delete({ where: { id: existing.id } })
    res.json({ data: deleted })
  } catch (error) {
    console.error('Error deleting update:', error)
    res.status(500).json({ message: 'Error deleting update' })
  }
}
