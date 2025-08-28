// Ambient type augmentation for Express Request
// Ensures req.user and req.shhh_secret are recognized by TypeScript

export {}

declare module 'express-serve-static-core' {
  interface Request {
    shhh_secret?: string;
    user?: string | import('jsonwebtoken').JwtPayload;
  }
}
