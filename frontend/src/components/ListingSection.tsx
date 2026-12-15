import { useQuery } from "@tanstack/react-query";
import ListingCard from "./ListingCard";
import { api } from "@/lib/api";

interface Listing{
    id : string
    title : string,
    description : string,
    price : string,
    picurl : string,
    available : boolean,
    stock : number,

}

export default function ListingSection({title} : {title : string}){

    const {data, isLoading, isError} = useQuery({
        queryKey: ['featured'],
        queryFn : async () => {
            const res = await api.get('/listings', {params: {limit : 8}});
            return res.data;
        }   
    })
return(
    <div className="bg-brand-bg flex flex-col gap-2 w-screen">
       <span className=" p-4 text-2xl text-brand-accent font-extrabold w-full border-b-4 border-brand-accent">{title}</span>
            <div className="flex flex-row gap-4 overflow-x-auto p-3 min-w-screen sm:no-scrollbar"> 
                {isLoading?<div className="w-92 h-36 bg-brand-bg"/> : data?.map((listing : Listing) => (
                    <ListingCard key = {listing.id} id = {listing.id}></ListingCard>
                ))}
            </div>
    </div>)
    
    
}