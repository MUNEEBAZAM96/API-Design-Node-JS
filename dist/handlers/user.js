"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.signin = exports.createNewUser = void 0;
const db_1 = __importDefault(require("../db"));
const auth_1 = require("../modules/auth");
const createNewUser = async (req, res) => {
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
};
exports.createNewUser = createNewUser;
const signin = async (req, res) => {
    const user = await db_1.default.user.findUnique({
        where: {
            username: req.body.username
        }
    });
    if (!user) {
        res.status(401);
        res.json({ message: 'nope' });
        return;
    }
    const isValid = await (0, auth_1.comparePasswords)(req.body.password, user.password);
    if (!isValid) {
        res.status(401);
        res.json({ message: 'nope' });
        return;
    }
    const token = (0, auth_1.createJWT)(user);
    res.json({ token });
};
exports.signin = signin;
//# sourceMappingURL=user.js.map