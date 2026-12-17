import express, { Router } from 'express';
import {jwtAuthLogin} from '../controllers/jwtAuth.ts'
import { jwtAuth } from '../middleware/jwtAuthMiddleware.ts';



export const authRouter = Router();


authRouter.post('/login', jwtAuthLogin);
authRouter.get('/verify', jwtAuth);