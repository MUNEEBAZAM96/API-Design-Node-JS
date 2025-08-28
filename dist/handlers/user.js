"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllUsers = exports.getCurrentUser = exports.signin = exports.createNewUser = void 0;
const db_1 = __importDefault(require("../db"));
const auth_1 = require("../modules/auth");
const createNewUser = async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ message: 'Username and password are required.' });
        }
        const user = await db_1.default.user.create({
            data: {
                username,
                password: await (0, auth_1.hashPassword)(password)
            }
        });
        const token = (0, auth_1.createJWT)(user);
        res.json({ token });
    }
    catch (error) {
        // Handle unique constraint violation specifically
        if (error.code === 'P2002' && error.meta?.target?.includes('username')) {
            return res.status(409).json({ message: 'Username already exists. Please choose a different username.' });
        }
        // Handle other errors
        console.error('Error creating user:', error);
        res.status(500).json({ message: 'Error creating user' });
    }
};
exports.createNewUser = createNewUser;
const signin = async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ message: 'Username and password are required.' });
        }
        const user = await db_1.default.user.findUnique({
            where: {
                username: username
            }
        });
        if (!user) {
            return res.status(401).json({ message: 'Invalid username or password' });
        }
        const isValid = await (0, auth_1.comparePasswords)(password, user.password);
        if (!isValid) {
            return res.status(401).json({ message: 'Invalid username or password' });
        }
        const token = (0, auth_1.createJWT)(user);
        res.json({ token });
    }
    catch (error) {
        console.error('Error during signin:', error);
        res.status(500).json({ message: 'Error during signin' });
    }
};
exports.signin = signin;
const getCurrentUser = async (req, res) => {
    try {
        // The user is already attached to req.user by the protect middleware
        const user = req.user;
        if (!user) {
            return res.status(401).json({ message: 'User not authenticated' });
        }
        // Get fresh user data from database
        const userData = await db_1.default.user.findUnique({
            where: { id: user.id || user.sub },
            select: {
                id: true,
                username: true,
            }
        });
        if (!userData) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({ user: userData });
    }
    catch (error) {
        console.error('Error getting current user:', error);
        res.status(500).json({ message: 'Error getting current user' });
    }
};
exports.getCurrentUser = getCurrentUser;
const getAllUsers = async (req, res) => {
    try {
        const users = await db_1.default.user.findMany({
            select: {
                id: true,
                username: true,
            }
        });
        res.json({ users });
    }
    catch (error) {
        console.error('Error getting all users:', error);
        res.status(500).json({ message: 'Error getting all users' });
    }
};
exports.getAllUsers = getAllUsers;
//# sourceMappingURL=user.js.map