import { useQuery } from "@tanstack/react-query"
import { api } from "@/lib/api"

interface Listing{

    title : string,
    description : string,
    price : string,
    picurl : string,
    available : boolean,
    stock : string,

}


async function listingQuery(id : string){

    const res = await api.get<Listing>(`/listings/${id}`);

    return res.data;

}

export default function ListingCard({id} : {id : string}){

    const {data, isPending} = useQuery({

        queryKey: ['listings', id],
        queryFn: () => listingQuery(id)
    })

    return (
        <article className="gap-0 rounded-3xl overflow-hidden lg:w-92 shrink-0 ">
        <div className="lg:w-92 h-36">
            { isPending? <img className = "block lg:w-92 h-full object-cover" src="https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png"/> : <img className = "block w-92 h-full object-cover" src={data?.picurl}/>}
        </div>
        <div className="bg-brand-surface flex flex-col items-start p-4 h-48 border gap-5 border-gray-200 rounded-b-3xl w-full">
            <div className="flex flex-col ">
            { isPending ? <h3 className="text-left line-clamp-1 max-w-full text-brand-green font-bold h-4 w-30 bg-gray-200 rounded-3xl"></h3> : <h3 className="text-left line-clamp-1 max-w-full text-brand-green font-bold">{data?.title}</h3>}
            {isPending? <p className="text-left line-clamp-2 max-w-full rounded-3xl text-brand-muted h-4 w-40 bg-gray-200"></p>  : <p className="text-left line-clamp-2 max-w-full text-brand-muted">{data?.description}</p>}
            </div>
            <div className="flex flex-row w-full justify-between items-center border-t border-gray-200 pt-8">
                <span className="text-brand-muted text-3xl">R${data?.price}</span>
                <button className="shrink-0 text-[24px] p-2 font-bold text-brand-surface bg-brand-muted rounded-3xl hover:bg-brand-green">Purchase</button>
            </div>
        </div>
        </article>

    )

}