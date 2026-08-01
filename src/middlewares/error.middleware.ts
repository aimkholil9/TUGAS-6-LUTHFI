import { Request, Response, NextFunction } from 'express';

// Global Error Handler Middleware
export const errorHandler = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.error(`[Error] ${err.message}`);
    const status = err.status || 500;
    const message = err.message || 'Terjadi kesalahan pada server (Internal Server Error)';
    
    res.status(status).json({
        success: false,
        status: status,
        message: message,
    });
};