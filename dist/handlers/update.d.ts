import type { Request, Response } from 'express';
export declare const getOneUpdate: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getUpdates: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const createUpdate: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const updateUpdate: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const deleteUpdate: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
