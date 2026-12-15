import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors'
import express from 'express';

import { listingRouter } from './routers/listingsRoutes.ts';

const PORT = process.env.PORT || 5555;

const app = express();
app.use(cors({origin: 'http://localhost:5173', credentials: true}));
app.use(express.json());


app.use('/api/listings', listingRouter);



app.listen(PORT, () => {console.log("SERVER RUNNING ON PORT " + PORT)})