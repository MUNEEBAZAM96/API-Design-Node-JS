import type { Request, Response } from 'express'
import prisma from '../db'

// Get all products for the authenticated user
export const getProducts = async (req: Request, res: Response) => {
  try {
    const userId: string | undefined = (req as any)?.user?.id
    if (!userId) {
      return res.status(401).json({ message: 'Not authorized' })
    }

    const userWithProducts = await prisma.user.findUnique({
      where: { id: userId },
      include: { products: true }
    })

    if (!userWithProducts) {
      return res.status(404).json({ message: 'User not found' })
    }

    res.json({ data: userWithProducts.products })
  } catch (error) {
    console.error('Error getting products:', error)
    res.status(500).json({ message: 'Error getting products' })
  }
}

// Get one product by id for the authenticated user
export const getOneProduct = async (req: Request, res: Response) => {
  try {
    const userId: string | undefined = (req as any)?.user?.id
    if (!userId) {
      return res.status(401).json({ message: 'Not authorized' })
    }

    const product = await prisma.product.findFirst({
      where: {
        id: req.params.id,
        belongsToId: userId
      }
    })

    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    res.json({ data: product })
  } catch (error) {
    console.error('Error getting product:', error)
    res.status(500).json({ message: 'Error getting product' })
  }
}

// Create one product for the authenticated user
export const createProduct = async (req: Request, res: Response) => {
  try {
    const userId: string | undefined = (req as any)?.user?.id
    if (!userId) {
      return res.status(401).json({ message: 'Not authorized' })
    }

    const { name } = req.body as { name?: string }
    if (!name) {
      return res.status(400).json({ message: 'Product name is required' })
    }

    const product = await prisma.product.create({
      data: {
        name,
        belongsToId: userId
      }
    })

    res.json({ data: product })
  } catch (error) {
    console.error('Error creating product:', error)
    res.status(500).json({ message: 'Error creating product' })
  }
}

// Update one product owned by the authenticated user
export const updateProduct = async (req: Request, res: Response) => {
  try {
    const userId: string | undefined = (req as any)?.user?.id
    if (!userId) {
      return res.status(401).json({ message: 'Not authorized' })
    }

    const { name } = req.body as { name?: string }
    if (!name) {
      return res.status(400).json({ message: 'Product name is required' })
    }

    // Ensure the product belongs to the user
    const existing = await prisma.product.findFirst({
      where: { id: req.params.id, belongsToId: userId }
    })
    if (!existing) {
      return res.status(404).json({ message: 'Product not found' })
    }

    const updated = await prisma.product.update({
      where: { id: existing.id },
      data: { name }
    })

    res.json({ data: updated })
  } catch (error) {
    console.error('Error updating product:', error)
    res.status(500).json({ message: 'Error updating product' })
  }
}

// Delete one product owned by the authenticated user
export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const userId: string | undefined = (req as any)?.user?.id
    if (!userId) {
      return res.status(401).json({ message: 'Not authorized' })
    }

    // Ensure the product belongs to the user
    const existing = await prisma.product.findFirst({
      where: { id: req.params.id, belongsToId: userId }
    })
    if (!existing) {
      return res.status(404).json({ message: 'Product not found' })
    }

    const deleted = await prisma.product.delete({ where: { id: existing.id } })
    res.json({ data: deleted })
  } catch (error) {
    console.error('Error deleting product:', error)
    res.status(500).json({ message: 'Error deleting product' })
  }
}
