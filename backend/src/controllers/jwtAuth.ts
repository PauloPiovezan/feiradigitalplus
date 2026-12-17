import dotenv from 'dotenv';
dotenv.config();
import type { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken'
const {sign, verify} = jwt
import {hash,compare} from 'bcrypt'
import { db } from "../prisma/db.ts";
import { success, z } from 'zod';

export interface jwtPayload{

    userId : string,
    username : string,

}



export const  authSchema = z.object({

    username : z.string().trim().min(3,"Username must be at least 3 characters long!"),
    password : z.string().trim().min(8, "Password must have at least 8 characters!")

})

    
//TODO: add wrong username error
export async function jwtAuthLogin(req : Request, res : Response, next : NextFunction){

    const parsed = authSchema.safeParse(req.body);

    if (!parsed.success){

        res.status(400).json({err : "Malformed request"})
        return

    }
    
    const {username, password} = parsed.data

    try {
        const passQuery = await db.orm.public.Users.whereUnique({username : username}).first();
        if (passQuery){
            const hash = passQuery.password;
            const match = await compare(password, hash)

            if(match){ 
                const payload : jwtPayload = {
                    userId : passQuery.id,
                    username : passQuery.username
                }

                const token = sign(payload, process.env.SECRET!, {expiresIn:"1h"})
                res.status(200).cookie('token',token,{
                    httpOnly : true,
                    secure: true,
                    sameSite : 'none',
                    maxAge: 3600000
                }).send()
                return

            }
            else {
                res.status(401).json({err : "Wrong password"});
                return
            }

        }
        else {
            res.status(500).json({err : "Internal Server error!"});
            return
        }
    }
    catch(err){
        next(err)
    }
}

