import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors'
import express from 'express';

import { listingRouter } from './routers/listingsRoutes.ts';
import { globalErrorHandler } from './middleware/globalErrorHandler.ts';

const PORT = Number(process.env.PORT) || 5555;

const app = express();
app.use(cors({origin: 'https://feiradigitalplus.vercel.app', credentials: true}));
app.use(express.json());


app.use('/api/listings', listingRouter);
app.use('/api', globalErrorHandler);


app.listen(PORT,'0.0.0.0', () => {console.log("SERVER RUNNING ON PORT " + PORT)})