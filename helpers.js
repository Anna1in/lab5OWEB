const path = require('path');

function createPath(page) {
    // повертає шлях до шаблону у views
    return path.join(__dirname, 'views', `${page}.ejs`);
}

function handleError(res, error) {
    console.error(error);
    if (res) {
        // якщо це API запит (json expected)
        if (res.headersSent) return;
        res.status(500).send({ error: 'Server error' });
    }
}

module.exports = { createPath, handleError };
