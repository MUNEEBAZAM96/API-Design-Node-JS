"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const router_1 = __importDefault(require("./router"));
const morgan_1 = __importDefault(require("morgan"));
const cors_1 = __importDefault(require("cors"));
const auth_1 = require("./modules/auth");
const user_1 = require("./handlers/user");
const db_1 = __importDefault(require("./db"));
const path_1 = __importDefault(require("path"));
const app = (0, express_1.default)();
// Middleware
app.use((0, cors_1.default)());
app.use((0, morgan_1.default)('dev'));
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Serve static files
app.use(express_1.default.static(path_1.default.join(__dirname, '../public')));
// Root route
app.get('/', (req, res) => {
    res.json({ message: 'API Server is running!' });
});
// Health check route (for Render deployment)
app.get('/health', (req, res) => {
    res.status(200).json({
        status: "OK",
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: process.env.NODE_ENV || 'development'
    });
});
// Auth routes (public)
app.post('/user', user_1.createNewUser);
app.post('/signin', user_1.signin);
// Protected user routes
app.get('/user', auth_1.protect, async (req, res) => {
    try {
        const payload = req.user;
        if (!payload?.id) {
            return res.status(400).json({ error: 'Invalid token' });
        }
        const user = await db_1.default.user.findUnique({
            where: { id: payload.id },
            select: { id: true, username: true }
        });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json({ user });
    }
    catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});
app.get('/user/:id', auth_1.protect, async (req, res) => {
    try {
        const user = await db_1.default.user.findUnique({
            where: { id: req.params.id },
            select: { id: true, username: true }
        });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json({ user });
    }
    catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});
// Add missing /users route
app.get('/users', auth_1.protect, async (req, res) => {
    try {
        const users = await db_1.default.user.findMany({
            select: { id: true, username: true, createdAt: true }
        });
        res.json({ users });
    }
    catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});
// Protected API routes
app.use('/api', auth_1.protect, router_1.default);
exports.default = app;
//# sourceMappingURL=server.js.map