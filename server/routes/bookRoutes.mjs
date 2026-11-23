import express from 'express';
import { getBooks, addBooks, updateBook, deleteBook } from '../controllers/bookController.mjs';
import authMiddleware from '../middleware/authMiddleware.mjs';

const router = express.Router();

router.get('/', authMiddleware, getBooks);
router.post('/', authMiddleware, addBooks);
router.patch('/:id', authMiddleware, updateBook);
router.delete('/:id', authMiddleware, deleteBook);

export default router