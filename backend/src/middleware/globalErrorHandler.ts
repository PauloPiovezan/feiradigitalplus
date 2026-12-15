import type { Request, Response, NextFunction } from "express";
import { isStructuredError } from "@prisma/orm-postgres/runtime";


export function globalErrorHandler( err : unknown, req : Request, res: Response, next : NextFunction){

    res.status(500).json({err : "An Unexpected Error occured"});
    return;


}