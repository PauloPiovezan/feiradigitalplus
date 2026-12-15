
interface Listing{

    title : string,
    description : string,
    price : string,
    picurl : string,
    stock : string,

}



export default function ListingCardPreview({listing} : {listing : Listing}){



    return (
        <article className="gap-0 rounded-3xl overflow-hidden lg:w-92 shrink-0 ">
        <div className="lg:w-92 h-36">
            <img className = "block w-92 h-full object-cover" src={listing.picurl}/>
        </div>
        <div className="bg-brand-surface flex flex-col items-start p-4 h-48 border gap-5 border-gray-200 rounded-b-3xl w-full">
            <div className="flex flex-col ">
            <h3 className="text-left line-clamp-1 max-w-full text-brand-green font-bold">{listing.title}</h3>
            <p className="text-left line-clamp-1 max-w-full text-brand-muted">{listing.description}</p>
            </div>
            <div className="flex flex-row w-full justify-between items-center border-t border-gray-200 pt-8">
                <span className="text-brand-muted text-3xl">R${listing.price}</span>
                <button className=" shrink-0 text-[24px] p-2 font-bold text-brand-surface bg-brand-muted rounded-3xl">Purchase</button>
            </div>
        </div>
        </article>

    )

}