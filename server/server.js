import express, { Router } from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import  'dotenv/config';

import connectDB from './config/mongodb.js';
import router from './routes/authRoutes.js';

const app = express();
const port = process.env.PORT || 4000
connectDB(); 

app.use(express.json());
app.use(cookieParser());
app.use(cors({credentials: true}));

//API endpoints
app.get('/', (req, res) => {
    res.send('API working');
});
app.use('/api/auth', router);

app.listen(port, () => {
    console.log (`Server is running on port ${port}`);
});


