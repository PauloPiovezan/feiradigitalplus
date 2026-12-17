import dotenv from 'dotenv';
dotenv.config()
import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
const {verify} = jwt




export async function jwtAuth(req : Request, res : Response, next : NextFunction) {

    const token = req.cookies.token

    if (!token){

        res.status(400).json({err : "No Token Provided!"})
        return
    }

    try {
    const payload = verify(token, process.env.SECRET!);
    res.status(200).send();
    

    }
    catch(err){

        res.status(403).json({err : "Invalid or Expired token!"})

    }

}