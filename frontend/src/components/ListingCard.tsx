import { useQuery } from "@tanstack/react-query"
import { api } from "@/lib/api"
import type { Listing } from "@/types/types";
import { Link } from "@tanstack/react-router";



async function listingQuery(id : string){

    const res = await api.get<Listing>(`/api/listings/${id}`);

    return res.data;

}

export default function ListingCard({id} : {id : string}){

    const {data, isPending, isError} = useQuery({

        queryKey: ['listings', id],
        queryFn: () => listingQuery(id)
    })



    return (
        <article className="gap-0 rounded-3xl overflow-hidden lg:w-92 shrink-0 ">
        <div className="lg:w-92 h-36">
            { isPending || isError? <img className = "block lg:w-92 h-full object-cover" src="https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png"/> : <img className = "block w-92 h-full object-cover" src={data?.picurl}/>}
        </div>
        <div className="bg-brand-surface flex flex-col items-start p-4 h-48 border gap-5 border-gray-200 rounded-b-3xl w-full">
            <div className="flex flex-col ">
            { isPending || isError ? <h3 className="text-left line-clamp-1  text-brand-green font-bold h-4 w-30 bg-gray-200 rounded-3xl"></h3> : <h3 className="text-left line-clamp-1  max-w-30 text-brand-green font-bold">{data?.title}</h3>}
            {isPending || isError? <p className="text-left line-clamp-2  rounded-3xl text-brand-muted h-4 w-40 bg-gray-200"></p>  : <p className="text-left line-clamp-1 w-full max-w-40 text-brand-muted">{data?.description}</p>}
            </div>
            <div className="flex flex-row w-full justify-between items-center border-t border-gray-200 pt-8">
                <span className="text-brand-muted text-3xl">R${data?.price}</span>
                <Link to={`/listing/${id}`}>
                <button className="shrink-0 text-[24px] p-2 font-bold text-brand-surface bg-brand-muted rounded-3xl hover:bg-brand-green">Purchase</button>
                </Link>
            </div>
        </div>
        </article>

    )

}