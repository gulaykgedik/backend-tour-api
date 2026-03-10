import express from 'express';
import tourRoutes from './routes/tourRoutes.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';
import cookieParser from 'cookie-parser';
import { NotFound } from './utils/errors.js';
import errorhandler from './middlewares/errorHandler.js';

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api/tours', tourRoutes);
app.use('/api/users', userRoutes);
app.use('/api/reviews', reviewRoutes);

app.use((req, res, next) => { next(NotFound("Aradığınız kaynak bulunamadı"));});

app.use(errorhandler);



export default app;