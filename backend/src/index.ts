import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors'
import express from 'express';

import { listingRouter } from './routers/listingsRoutes.ts';
import { globalErrorHandler } from './middleware/globalErrorHandler.ts';
import { authRouter } from './routers/authRoutes.ts';
import { usersRouter } from './routers/usersRoutes.ts';
import cookieParser from 'cookie-parser';
import { jwtAuth } from './middleware/jwtAuthMiddleware.ts';

const PORT = Number(process.env.PORT) || 5555;

const app = express();
//
app.use(cors({origin : process.env.ORIGIN_URL || "http://localhost:5173", credentials: true}));
app.use(express.json());
app.use(cookieParser());
app.use('/auth', authRouter);
app.use('/auth', usersRouter);
app.use('/api/listings', listingRouter);
app.use('/api', globalErrorHandler);


app.listen(PORT,'0.0.0.0', () => {console.log("SERVER RUNNING ON PORT " + PORT)})