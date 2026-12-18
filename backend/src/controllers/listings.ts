import dotenv from 'dotenv'
dotenv.config()
import type { Request, Response, NextFunction } from "express";
import { db } from "../prisma/db.ts";
import {xid, z} from 'zod';
import jwt from 'jsonwebtoken';
import type { jwtPayload } from './jwtAuth.ts';
const {verify} = jwt;

type Listing = NonNullable<
  Awaited<ReturnType<typeof db.orm.public.Listings.first>>
>;
//Verify POST request body
const newListingSchema = z.object({

    title : z.string().trim().min(1,"Missing Title").max(100, "Title is too long"),
    description : z.string().trim().min(1,"Missing Description").max(500, "Description is too long"),
    price : z.string().trim().min(1,"Missing Price"),
    picurl : z.string().trim().min(1, "Missing Picture URL"),
    stock : z.number("Stock must be a number").positive("Stock must be larger than zero"),
    category : z.enum(["food", "plants", "gifts", "crafts", "clothing", "other","all"]),
    userId : z.uuid()


})
//Verify PUT request body
const editListingSchema = z.object({

    title : z.string().trim().min(1,"Missing Title").max(100, "Title is too long"),
    description : z.string().trim().min(1,"Missing Description").max(500, "Description is too long"),
    price : z.string().trim().min(1,"Missing Price"),
    picurl : z.string().trim().min(1, "Missing Picture URL"),
    stock : z.number("Stock must be a number").positive("Stock must be larger than zero"),
    category : z.enum(["food", "plants", "gifts", "crafts", "clothing", "other", "all"])


})

const getListingQuerySchema = z.object({
    limit: z.coerce.number().positive("Limit must be positive").min(2,"Limit must be at least 2"),
    sortBy : z.string(),
    category : z.string().optional(),
})

//GET a single listing via it's id
export async function getListing(req : Request<{ id: string }>, res : Response, next : NextFunction){
    
    const { id } = req.params;

    if (!z.uuid().safeParse(id).success){

        res.status(400).json({err : "Invalid Listing ID!"});
        return;

    }
    
    try {

    const listing : Listing | null = await db.orm.public.Listings.whereUnique({id : id}).first();
    
        if (!listing){

            res.status(404).json({err : "Listing Not Found!"});
            return;

        }

        res.status(200).json(listing);
        return;

    }

    catch(err) {

        next(err);

    }
}
//GET a set amount of listings with sorting.
export async function getListings(req : Request<{ id: string }>, res : Response, next : NextFunction){
    


    const result = getListingQuerySchema.safeParse(req.query);

    if (!result.success){
        res.status(400).json({err : result.error.issues[0].message});
        return;
    }

    try {
    const {limit, sortBy, category} = result.data

    const query = category === "all" ? db.orm.public.Listings : db.orm.public.Listings.where({category : category})

    let listings : Listing[]
    
    switch(sortBy) {
    case "new" :
    listings = await query.orderBy((l) => (l.listedat.desc())).limit(limit).all();
    break;

    case "deals" :
    listings = await query.orderBy((l) => (l.price.asc())).limit(limit).all();
    break;

    default : 
    listings = await query.limit(limit).all();

    break;
    }
        //console.log(result.data.limit)
        if (listings.length == 0){

            res.status(404).json({err : "Listings Not Found!"});
            return;

        }

        res.status(200).json(listings);
        return;

    }

    catch(err) {

        next(err);

    }
}
//POST a new listing
export async function postListing(req : Request, res : Response, next : NextFunction) {

    const rawListing = req.body;
    let token : jwtPayload;
    try {
    token = verify(req.cookies.token,process.env.SECRET!) as jwtPayload;
    }
    catch(err){
       next(err)
       return
    }

    const parsed = newListingSchema.safeParse({...rawListing, userId : token.userId});

    if (!parsed.success){

        res.status(400).json({err : parsed.error.issues[0].message || "Malformed Request"});
        return;

    }

    try {

        db.orm.public.Listings.create(parsed.data);
        res.status(201).send();
        return;

    }
    catch(err){

        next(err);

    }


}
//DELETE a single listing based on it's id
export async function deleteListing(req : Request<{ id: string }>, res : Response, next : NextFunction){
    
    const { id } = req.params;

    if (!z.uuid().safeParse(id).success){

        res.status(400).json({err : "Invalid Listing ID!"});
        return;

    }
    
    try {

    await db.orm.public.Listings.where({id : id}).delete();
    
        res.status(204).send();
        return;

    }

    catch(err) {

        next(err);

    }
}
//UPDATE a listing
export async function editListing(req : Request<{ id: string }>, res : Response, next : NextFunction) : Promise<void>{
    
    const rawListing = req.body;

    const parsed = editListingSchema.safeParse(rawListing);


    const { id } = req.params;

    if (!z.uuid().safeParse(id).success || !parsed.success){

        res.status(400).json({err : "Invalid Listing ID!"});
        return;

    }
    
    try {

    const listing : Listing | null = await db.orm.public.Listings.whereUnique({id : id}).update(parsed.data);
    
        if (!listing){

            res.status(404).json({err : "Listing Not Found!"});
            return;

        }

        res.status(204).json(listing);
        return;

    }

    catch(err) {

        next(err);

    }
}
