const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');
const bookRoutes = require('./routes/books');
const { handleError } = require('./helpers');

// Apollo Server
const { ApolloServer } = require('apollo-server-express');
const typeDefs = require('./graphql/typeDefs');
const resolvers = require('./graphql/resolvers');

const app = express();
const PORT = process.env.PORT || 3000;
const db = "mongodb://localhost:27017/libraryDB";

//Express
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(expressLayouts);
app.set('layout', 'layouts/main');

// --- Підключення до MongoDB ---
mongoose
    .connect(db)
    .then(() => console.log("Connected to DB"))
    .catch((error) => {
        console.log("DB connection error:", error);
        handleError(null, error);
    });

app.get('/', (req, res) => res.redirect('/books'));
app.use('/', bookRoutes);
app.use((err, req, res, next) => {
    console.error(err);
    if (res.headersSent) return next(err);
    res.status(500).send('Server error');
});

//Apollo Server
async function startApolloServer() {
    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();

    server.applyMiddleware({ app, path: '/graphql' });

    app.listen(PORT, () => {
        console.log(`Express server listening on port ${PORT}`);
        console.log(`GraphQL endpoint: http://localhost:${PORT}${server.graphqlPath}`);
    });
}

startApolloServer().catch(err => console.error('Apollo Server error:', err));
