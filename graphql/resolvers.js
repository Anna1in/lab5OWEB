const { GraphQLScalarType, Kind } = require('graphql');
const Book = require('../model/Book');

// Простий scalar Date (парсить ISO-рядки)
const DateScalar = new GraphQLScalarType({
    name: 'Date',
    description: 'Date custom scalar type that serializes to ISO string',
    serialize(value) {
        // value from server (Date)
        return value instanceof Date ? value.toISOString() : value;
    },
    parseValue(value) {
        // value from client (variables)
        return value ? new Date(value) : null;
    },
    parseLiteral(ast) {
        if (ast.kind === Kind.STRING) {
            return new Date(ast.value);
        }
        return null;
    }
});

const resolvers = {
    Date: DateScalar,

    Query: {
        books: async () => {
            return await Book.find().sort({ createdAt: -1 });
        },
        book: async (_, { id }) => {
            return await Book.findById(id);
        }
    },

    Mutation: {
        addBook: async (_, { input }) => {
            const { title, reader, issueDate, returnDate } = input;
            const book = new Book({
                title,
                reader,
                issueDate: new Date(issueDate),
                returnDate: returnDate ? new Date(returnDate) : null
            });
            return await book.save();
        },

        editBook: async (_, { id, input }) => {
            const updates = {};
            if (input.title !== undefined) updates.title = input.title;
            if (input.reader !== undefined) updates.reader = input.reader;
            if (input.issueDate !== undefined) updates.issueDate = new Date(input.issueDate);
            if (input.returnDate !== undefined) updates.returnDate = input.returnDate ? new Date(input.returnDate) : null;

            const updated = await Book.findByIdAndUpdate(id, updates, { new: true });
            if (!updated) throw new Error('Book not found');
            return updated;
        },

        deleteBook: async (_, { id }) => {
            const deleted = await Book.findByIdAndDelete(id);
            return !!deleted;
        }
    }
};

module.exports = resolvers;

