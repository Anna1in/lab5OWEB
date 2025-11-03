const express = require('express');
const router = express.Router();
const controller = require('../controllers/bookController');

// WEB routes
router.get('/books', controller.getBooks);
router.get('/add-book', controller.getAddBook);
router.post('/add-book', controller.addBook);
router.get('/books/:id', controller.getBook);
router.get('/edit/:id', controller.getEditBook);
router.put('/edit/:id', controller.editBook);
router.delete('/books/:id', controller.deleteBook);

// API routes (JSON)
router.get('/api/books', controller.apiGetBooks);
router.get('/api/books/:id', controller.apiGetBook);
router.post('/api/books', controller.apiAddBook);
router.put('/api/books/:id', controller.apiEditBook);
router.delete('/api/books/:id', controller.apiDeleteBook);

module.exports = router;
