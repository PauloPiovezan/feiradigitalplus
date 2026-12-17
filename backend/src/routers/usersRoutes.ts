import { Router } from 'express'
import {postUser} from '../controllers/users.ts'

export const usersRouter = Router()


usersRouter.post('/users',postUser);