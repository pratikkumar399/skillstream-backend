import express from 'express';
import cookieParser from 'cookie-parser';
import authRoutes from './modules/auth/routes';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cookieParser()); // parse cookies
app.use(express.json()); // parse JSON bodies
app.use('/api/auth', authRoutes);


const port = process.env.PORT || 4000;

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
}); 