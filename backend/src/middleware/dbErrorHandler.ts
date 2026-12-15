import { Request, Response, NextFunction } from "express";
import { isStructuredError } from "@prisma/orm-postgres/runtime";


export function errorHandler(req : Request, res: Response, next : NextFunction, err : unknown){


    if (err && typeof err == "object" && "sqlState" in err){

 
        //TODO: Handle DB Errors


    }



}