import express, { Router } from 'express';
import { deleteListing, getListing, getListings, postListing } from '../controllers/listings.ts';



export const listingRouter = Router();


listingRouter.get('/:id', getListing);

listingRouter.get('/',getListings);

listingRouter.post('/', postListing);

listingRouter.delete('/:id', deleteListing);
