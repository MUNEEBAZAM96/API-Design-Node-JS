"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUpdate = exports.updateUpdate = exports.createUpdate = exports.getUpdates = exports.getOneUpdate = void 0;
const db_1 = __importDefault(require("../db"));
const getOneUpdate = async (req, res) => {
    try {
        const userId = req?.user?.id;
        if (!userId)
            return res.status(401).json({ message: 'Not authorized' });
        const update = await db_1.default.update.findFirst({
            where: { id: req.params.id, product: { belongsToId: userId } }
        });
        if (!update)
            return res.status(404).json({ message: 'Update not found' });
        res.json({ data: update });
    }
    catch (error) {
        console.error('Error getting update:', error);
        res.status(500).json({ message: 'Error getting update' });
    }
};
exports.getOneUpdate = getOneUpdate;
const getUpdates = async (req, res) => {
    try {
        const userId = req?.user?.id;
        if (!userId)
            return res.status(401).json({ message: 'Not authorized' });
        const updates = await db_1.default.update.findMany({
            where: { product: { belongsToId: userId } },
            orderBy: { createdAt: 'desc' }
        });
        res.json({ data: updates });
    }
    catch (error) {
        console.error('Error getting updates:', error);
        res.status(500).json({ message: 'Error getting updates' });
    }
};
exports.getUpdates = getUpdates;
const createUpdate = async (req, res) => {
    try {
        const userId = req?.user?.id;
        if (!userId)
            return res.status(401).json({ message: 'Not authorized' });
        const { title, body, status, version, productId } = req.body;
        if (!title || !body || !productId) {
            return res.status(400).json({ message: 'title, body and productId are required' });
        }
        // ensure product belongs to user
        const product = await db_1.default.product.findFirst({ where: { id: productId, belongsToId: userId } });
        if (!product)
            return res.status(403).json({ message: 'Product not found or not owned by user' });
        const update = await db_1.default.update.create({
            data: {
                title, body, status: status ?? 'IN_PROGRESS', version,
                productId: product.id
            }
        });
        res.json({ data: update });
    }
    catch (error) {
        console.error('Error creating update:', error);
        res.status(500).json({ message: 'Error creating update' });
    }
};
exports.createUpdate = createUpdate;
const updateUpdate = async (req, res) => {
    try {
        const userId = req?.user?.id;
        if (!userId)
            return res.status(401).json({ message: 'Not authorized' });
        const existing = await db_1.default.update.findFirst({
            where: { id: req.params.id, product: { belongsToId: userId } }
        });
        if (!existing)
            return res.status(404).json({ message: 'Update not found' });
        const { title, body, status, version } = req.body;
        const updated = await db_1.default.update.update({
            where: { id: existing.id },
            data: { title, body, status, version }
        });
        res.json({ data: updated });
    }
    catch (error) {
        console.error('Error updating update:', error);
        res.status(500).json({ message: 'Error updating update' });
    }
};
exports.updateUpdate = updateUpdate;
const deleteUpdate = async (req, res) => {
    try {
        const userId = req?.user?.id;
        if (!userId)
            return res.status(401).json({ message: 'Not authorized' });
        const existing = await db_1.default.update.findFirst({
            where: { id: req.params.id, product: { belongsToId: userId } }
        });
        if (!existing)
            return res.status(404).json({ message: 'Update not found' });
        const deleted = await db_1.default.update.delete({ where: { id: existing.id } });
        res.json({ data: deleted });
    }
    catch (error) {
        console.error('Error deleting update:', error);
        res.status(500).json({ message: 'Error deleting update' });
    }
};
exports.deleteUpdate = deleteUpdate;
//# sourceMappingURL=update.js.map