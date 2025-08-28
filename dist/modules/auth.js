"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.protect = exports.createJWT = exports.hashPassword = exports.comparePasswords = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const comparePasswords = (password, hash) => {
    return bcrypt_1.default.compare(password, hash);
};
exports.comparePasswords = comparePasswords;
const hashPassword = (password) => {
    return bcrypt_1.default.hash(password, 5);
};
exports.hashPassword = hashPassword;
const createJWT = (user) => {
    const token = jsonwebtoken_1.default.sign({
        id: user.id,
        username: user.username,
    }, process.env.JWT_SECRET || 'fallback-secret');
    return token;
};
exports.createJWT = createJWT;
const protect = (req, res, next) => {
    const bearer = req.headers.authorization;
    if (!bearer) {
        res.status(401);
        res.send('Not authorized');
        return;
    }
    const [scheme, token] = bearer.split(' ');
    if (scheme?.toLowerCase() !== 'bearer' || !token) {
        res.status(401);
        res.send('Not authorized');
        return;
    }
    try {
        const secret = process.env.JWT_SECRET || 'fallback-secret';
        const payload = jsonwebtoken_1.default.verify(token, secret);
        req.user = payload;
        next();
        return;
    }
    catch (e) {
        res.status(401);
        res.send('Not authorized');
        return;
    }
};
exports.protect = protect;
//# sourceMappingURL=auth.js.map