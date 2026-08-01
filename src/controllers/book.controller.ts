import { Request, Response, NextFunction } from 'express';

// Interface
export interface Book {
    id: number;
    title: string;
    author: string;
    year: number;
}

// Data dummy
let books: Book[] = [];

// GET Semua Buku
export const getAllBooks = (req: Request, res: Response, next: NextFunction) => {
    try {
        res.status(200).json({ data: books });
    } catch (error) {
        next(error);
    }
};

// GET Buku by ID
export const getBookById = (req: Request, res: Response, next: NextFunction) => {
    try {
        const bookId = parseInt(req.params.id as string);
        const book = books.find(b => b.id === bookId);

        if (!book) {
            const error = new Error('Buku tidak ada');
            (error as any).status = 404;
            throw error;
        }

        res.status(200).json({ data: book });
    } catch (error) {
        next(error);
    }
};

// POST Tambah Buku Baru
export const createBook = (req: Request, res: Response, next: NextFunction) => {
    try {
        const { title, author, year } = req.body as { title: string; author: string; year: number };
        
        const bukubaru: Book = {
            id: books.length > 0 ? books[books.length - 1].id + 1 : 1,
            title,
            author,
            year
        };

        books.push(bukubaru);
        res.status(201).json({ message: "buku ditambahkan", data: bukubaru });
    } catch (error) {
        next(error);
    }
};

// PUT Update Buku
export const updateBook = (req: Request, res: Response, next: NextFunction) => {
    try {
        const bookId = parseInt(req.params.id as string);
        const { title, author, year } = req.body as { title: string; author: string; year: number };

        const bookindex = books.findIndex(b => b.id === bookId);

        if (bookindex === -1) {
            const error = new Error('Buku tidak ada');
            (error as any).status = 404;
            throw error;
        }

        books[bookindex] = { ...books[bookindex], title, author, year };
        res.status(200).json({ message: 'Buku sudah berhasil di update', data: books[bookindex] });
    } catch (error) {
        next(error);
    }
};

// DELETE Hapus Buku
export const deleteBook = (req: Request, res: Response, next: NextFunction) => {
    try {
        const bookId = parseInt(req.params.id as string);
        const bookindex = books.findIndex(b => b.id === bookId);

        if (bookindex === -1) {
            const error = new Error('Buku Tidak Ada/Ditemukan');
            (error as any).status = 404;
            throw error;
        }

        books.splice(bookindex, 1);
        res.status(200).json({ message: 'Buku Berhasil Dihapus, Bye - Bye' });
    } catch (error) {
        next(error);
    }
};