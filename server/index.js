import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { graphqlHTTP } from 'express-graphql';
import { CustomGraphQLSchema } from './schema/schema.js';
import path from 'path';
import connectMongoDb from './config/db.js';

dotenv.config();
const port = process.env.PORT || 5000;

const app = express();

// Connect to MongoDB
connectMongoDb();

app.use(cors());

const __dirname = path.resolve();

// Middleware
app.use('/graphql', graphqlHTTP({
    schema: CustomGraphQLSchema,
    graphiql: process.env.NODE_ENV === 'development'
}));

if (process.env.NODE_ENV === 'production') {
    const dirPath = path.join(__dirname, '/client/build');
    app.use(express.static(dirPath));

    app.get('/', (req, res) => {
        res.sendFile(path.resolve(__dirname, 'client', 'build', 'index.html'));
    });
}

app.listen(port, () => console.log('Server running on port 5000'));