import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { graphqlHTTP } from 'express-graphql';
import { CustomGraphQLSchema } from './schema/schema.js';
import colors from 'colors';
import connectMongoDb from './config/db.js';

dotenv.config();
const port = process.env.PORT || 5000;

const app = express();

// Connect to MongoDB
connectMongoDb();

app.use(cors())

// Middleware
app.use('/graphql', graphqlHTTP({
    schema: CustomGraphQLSchema,
    graphiql: process.env.NODE_ENV === 'development'
}));

app.listen(port, () => console.log('Server running on port 5000'));