import { Request, Response, NextFunction } from 'express';

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];

    // Cek apakah header authorization ada dan nilainya "rahasia"
    if (authHeader !== 'rahasia') {
        const error = new Error('Unauthorized: Akses ditolak! Anda tidak memiliki izin.');
        (error as any).status = 401; // Set status HTTP menjadi 401
        return next(error); // Lempar ke Global Error Handler
    }

    // Jika authorization benar, lanjut ke fungsi Controller berikutnya
    next();
};