"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProduct = exports.updateProduct = exports.createProduct = exports.getOneProduct = exports.getProducts = void 0;
const db_1 = __importDefault(require("../db"));
// Get all products for the authenticated user
const getProducts = async (req, res) => {
    try {
        const userId = req?.user?.id;
        if (!userId) {
            return res.status(401).json({ message: 'Not authorized' });
        }
        const userWithProducts = await db_1.default.user.findUnique({
            where: { id: userId },
            include: { products: true }
        });
        if (!userWithProducts) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({ data: userWithProducts.products });
    }
    catch (error) {
        console.error('Error getting products:', error);
        res.status(500).json({ message: 'Error getting products' });
    }
};
exports.getProducts = getProducts;
// Get one product by id for the authenticated user
const getOneProduct = async (req, res) => {
    try {
        const userId = req?.user?.id;
        if (!userId) {
            return res.status(401).json({ message: 'Not authorized' });
        }
        const product = await db_1.default.product.findFirst({
            where: {
                id: req.params.id,
                belongsToId: userId
            }
        });
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json({ data: product });
    }
    catch (error) {
        console.error('Error getting product:', error);
        res.status(500).json({ message: 'Error getting product' });
    }
};
exports.getOneProduct = getOneProduct;
// Create one product for the authenticated user
const createProduct = async (req, res) => {
    try {
        const userId = req?.user?.id;
        if (!userId) {
            return res.status(401).json({ message: 'Not authorized' });
        }
        const { name } = req.body;
        if (!name) {
            return res.status(400).json({ message: 'Product name is required' });
        }
        const product = await db_1.default.product.create({
            data: {
                name,
                belongsToId: userId
            }
        });
        res.json({ data: product });
    }
    catch (error) {
        console.error('Error creating product:', error);
        res.status(500).json({ message: 'Error creating product' });
    }
};
exports.createProduct = createProduct;
// Update one product owned by the authenticated user
const updateProduct = async (req, res) => {
    try {
        const userId = req?.user?.id;
        if (!userId) {
            return res.status(401).json({ message: 'Not authorized' });
        }
        const { name } = req.body;
        if (!name) {
            return res.status(400).json({ message: 'Product name is required' });
        }
        // Ensure the product belongs to the user
        const existing = await db_1.default.product.findFirst({
            where: { id: req.params.id, belongsToId: userId }
        });
        if (!existing) {
            return res.status(404).json({ message: 'Product not found' });
        }
        const updated = await db_1.default.product.update({
            where: { id: existing.id },
            data: { name }
        });
        res.json({ data: updated });
    }
    catch (error) {
        console.error('Error updating product:', error);
        res.status(500).json({ message: 'Error updating product' });
    }
};
exports.updateProduct = updateProduct;
// Delete one product owned by the authenticated user
const deleteProduct = async (req, res) => {
    try {
        const userId = req?.user?.id;
        if (!userId) {
            return res.status(401).json({ message: 'Not authorized' });
        }
        // Ensure the product belongs to the user
        const existing = await db_1.default.product.findFirst({
            where: { id: req.params.id, belongsToId: userId }
        });
        if (!existing) {
            return res.status(404).json({ message: 'Product not found' });
        }
        const deleted = await db_1.default.product.delete({ where: { id: existing.id } });
        res.json({ data: deleted });
    }
    catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({ message: 'Error deleting product' });
    }
};
exports.deleteProduct = deleteProduct;
//# sourceMappingURL=product.js.map