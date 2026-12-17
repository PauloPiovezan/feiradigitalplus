import dotenv from 'dotenv';
dotenv.config()
import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import type { jwtPayload } from '../controllers/jwtAuth.ts';
import { db } from '../prisma/db.ts';
import { string } from 'zod';
const {verify} = jwt




export async function jwtAuthVerify(req : Request, res : Response, next : NextFunction) {

    const token = req.cookies.token

    if (!token){

        res.status(400).json({err : "No Token Provided!"})
        return
    }

    try {
    const payload = verify(token, process.env.SECRET!);
    res.status(200).json(payload);
    

    }
    catch(err){

        res.status(403).json({err : "Invalid or Expired token!"})

    }

}

export async function jwtAuth(req : Request <{id : string}>, res : Response, next : NextFunction) {
    const {id} = req.params

    if (typeof id !== 'string'){
        
        res.status(400).json({err : "Malformed request"})
        return
    }

    const listing = await db.orm.public.Listings.whereUnique({id : id}).first();
    const userId = listing ? listing.userId : null 
    const token = req.cookies.token

    if (!token){

        res.status(400).json({err : "No Token Provided!"})
        return
    }

    try {
    const payload = verify(token, process.env.SECRET!) as jwtPayload;

        if (userId == payload.userId){

            next();

        }
        else{
            res.status(403).send("Unauthorized request!")
        }
        
    

    }
    catch(err){

        res.status(403).json({err : "Invalid or Expired token!"})

    }

}