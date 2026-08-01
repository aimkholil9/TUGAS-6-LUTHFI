import express from 'express';
import bookRoute from './routes/book.route';
import { errorHandler } from './middlewares/error.middleware';

const app = express();
const PORT = 5000; // Sesuai dengan port di codingan aslimu

app.use(express.json()); // Global middleware

// ==========================================
// DAFTAR ROUTES
// ==========================================
// Semua rute buku akan diawali dengan /api/books
app.use('/api/books', bookRoute);

// Fallback untuk route yang tidak terdaftar (404)
app.use((req, res, next) => {
    const err = new Error(`Rute ${req.originalUrl} tidak ditemukan`);
    (err as any).status = 404;
    next(err);
});

// ==========================================
// GLOBAL ERROR HANDLER
// (HARUS SELALU BERADA DI PALING BAWAH!)
// ==========================================
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`SERVER BERJALAN DI http://localhost:${PORT}`);
});