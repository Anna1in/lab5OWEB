const Book = require('../model/Book');
const { createPath, handleError } = require('../helpers');

// Render список книг (видач)
const getBooks = (req, res) => {
    const title = 'Books';
    Book.find().sort({ createdAt: -1 })
        .then(books => res.render('books', { books, title }))
        .catch(error => handleError(res, error));
};

// Рендер форми додавання
const getAddBook = (req, res) => {
    const title = 'Add Book';
    res.render('add-book', { title });
};

// Додати книгу
const addBook = (req, res) => {
    const { title, reader, issueDate, returnDate } = req.body;
    const book = new Book({ title, reader, issueDate: new Date(issueDate), returnDate: returnDate ? new Date(returnDate) : null });
    book.save()
        .then(() => res.redirect('/books'))
        .catch(error => handleError(res, error));
};

// Рендер окремої книги
const getBook = (req, res) => {
    const title = 'Book';
    Book.findById(req.params.id)
        .then(book => {
            if (!book) return res.status(404).send('Not found');
            res.render('book', { book, title });
        })
        .catch(error => handleError(res, error));
};

// Рендер форми редагування
const getEditBook = (req, res) => {
    const title = 'Edit Book';
    Book.findById(req.params.id)
        .then(book => {
            if (!book) return res.status(404).send('Not found');
            res.render('edit-book', { book, title });
        })
        .catch(error => handleError(res, error));
};

// Оновити запис
const editBook = (req, res) => {
    const { title, reader, issueDate, returnDate } = req.body;
    const { id } = req.params;
    Book.findByIdAndUpdate(id, { title, reader, issueDate: new Date(issueDate), returnDate: returnDate ? new Date(returnDate) : null }, { new: true })
        .then(() => res.redirect(`/books/${id}`))
        .catch(error => handleError(res, error));
};

// Видалити запис
const deleteBook = (req, res) => {
    Book.findByIdAndDelete(req.params.id)
        .then(() => res.redirect('/books'))
        .catch(error => handleError(res, error));
};

/* --- API (JSON) --- */

// Список у форматі JSON
const apiGetBooks = (req, res) => {
    Book.find().sort({ createdAt: -1 })
        .then(books => res.json(books))
        .catch(error => handleError(res, error));
};

// Один запис JSON
const apiGetBook = (req, res) => {
    Book.findById(req.params.id)
        .then(book => {
            if (!book) return res.status(404).json({ error: 'Not found' });
            res.json(book);
        })
        .catch(error => handleError(res, error));
};

// API: створити запис (JSON)
const apiAddBook = (req, res) => {
    const { title, reader, issueDate, returnDate } = req.body;
    const book = new Book({ title, reader, issueDate: new Date(issueDate), returnDate: returnDate ? new Date(returnDate) : null });
    book.save()
        .then(saved => res.status(201).json(saved))
        .catch(error => handleError(res, error));
};

// API: оновити запис (JSON)
const apiEditBook = (req, res) => {
    const { title, reader, issueDate, returnDate } = req.body;
    const { id } = req.params;
    Book.findByIdAndUpdate(id, { title, reader, issueDate: new Date(issueDate), returnDate: returnDate ? new Date(returnDate) : null }, { new: true })
        .then(updated => {
            if (!updated) return res.status(404).json({ error: 'Not found' });
            res.json(updated);
        })
        .catch(error => handleError(res, error));
};

// API: видалити (JSON)
const apiDeleteBook = (req, res) => {
    Book.findByIdAndDelete(req.params.id)
        .then(deleted => {
            if (!deleted) return res.status(404).json({ error: 'Not found' });
            res.json({ message: 'Deleted' });
        })
        .catch(error => handleError(res, error));
};

module.exports = {
    getBooks,
    getAddBook,
    addBook,
    getBook,
    getEditBook,
    editBook,
    deleteBook,
    apiGetBooks,
    apiGetBook,
    apiAddBook,
    apiEditBook,
    apiDeleteBook
};
