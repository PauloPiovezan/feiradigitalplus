import express, { Router } from 'express';
import { deleteListing, editListing, getListing, getListings, postListing } from '../controllers/listings.ts';
import { jwtAuth } from '../middleware/jwtAuthMiddleware.ts';



export const listingRouter = Router();


listingRouter.get('/:id', getListing);

listingRouter.get('/',getListings);

listingRouter.post('/', postListing);

listingRouter.delete('/:id', jwtAuth, deleteListing);

listingRouter.put('/:id', jwtAuth, editListing);
