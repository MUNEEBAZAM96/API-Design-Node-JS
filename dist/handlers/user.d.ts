import type { Request, Response } from 'express';
export declare const createNewUser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const signin: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getCurrentUser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getAllUsers: (req: Request, res: Response) => Promise<void>;
