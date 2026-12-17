import express, { Router } from 'express';
import {jwtAuthLogin} from '../controllers/jwtAuth.ts'
import { jwtAuthVerify } from '../middleware/jwtAuthMiddleware.ts';



export const authRouter = Router();


authRouter.post('/login', jwtAuthLogin);
authRouter.get('/verify', jwtAuthVerify);