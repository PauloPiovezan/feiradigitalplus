import type { Listing } from "@/types/types";
import { Link } from "@tanstack/react-router";



export default function ListingCard({listing} : {listing : Listing}){

    return (
        <article className="gap-0 rounded-3xl overflow-hidden lg:w-92 shrink-0 ">
        <div className="lg:w-92 h-36">
            <img className = "block w-92 h-full object-cover" src={listing.picurl}/>
        </div>
        <div className="bg-brand-surface flex flex-col items-start p-4 h-48 border gap-5 border-gray-200 rounded-b-3xl w-full">
            <div className="flex flex-col w-full ">
            <div className="flex flex-row justify-between gap-2">
                <h3 className="text-left line-clamp-1 max-w-30 text-brand-green font-bold">{listing.title}</h3>
                <h3 className="text-brand-surface bg-brand-green rounded-3xl p-1 font-bold">{listing.category}</h3>
            </div>
            
             <p className="text-left line-clamp-1 w-full max-w-40 text-brand-muted">{listing.description}</p>
            </div>
            <div className="flex flex-row w-full justify-between items-center border-t border-gray-200 pt-4">
                <span className="text-brand-muted text-3xl">R${listing.price}</span>
                <Link to={`/listing/${listing.id}`}>
                <button className="shrink-0 text-[24px] p-2 font-bold text-brand-surface bg-brand-muted rounded-3xl hover:bg-brand-green">Purchase</button>
                </Link>
            </div>
        </div>
        </article>

    )

}