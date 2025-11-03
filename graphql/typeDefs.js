
const { gql } = require('graphql-tag');

const typeDefs = gql`
  scalar Date

  type Book {
    _id: ID!
    title: String!
    reader: String!
    issueDate: Date!
    returnDate: Date
    createdAt: Date
    updatedAt: Date
  }

  input BookInput {
    title: String!
    reader: String!
    issueDate: String!   # ISO date string
    returnDate: String
  }

  input BookUpdateInput {
    title: String
    reader: String
    issueDate: String
    returnDate: String
  }

  type Query {
    books: [Book!]!
    book(id: ID!): Book
  }

  type Mutation {
    addBook(input: BookInput!): Book!
    editBook(id: ID!, input: BookUpdateInput!): Book!
    deleteBook(id: ID!): Boolean!
  }
`;

module.exports = typeDefs;
