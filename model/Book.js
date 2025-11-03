const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const bookSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    reader: {
        type: String,
        required: true
    },

    issueDate: {
        type: Date,
        required: true
    },
    returnDate: {
        type: Date,
        required: false // може бути порожньо, якщо ще не повернена
    }
}, { timestamps: true });

const Book = mongoose.model('Book', bookSchema);
module.exports = Book;
