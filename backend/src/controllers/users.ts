import type { NextFunction, Request, Response } from "express";
import z from "zod";
import {hash} from 'bcrypt';
import { db } from "../prisma/db.ts";
import { authSchema } from "./jwtAuth.ts";


export async function postUser(req : Request, res : Response, next : NextFunction) {
    
    const parsed = authSchema.safeParse(req.body)

    if(!parsed.success){

        res.status(400).json({err : "Malformed request"})
        return

    }

    const {username, password} = parsed.data;
    const passHash = await hash(password, 10);
    try {

        await db.orm.public.Users.create({password : passHash, username : username});
        res.status(201).send();
    }
    catch(err){
        next(err)
    }
}