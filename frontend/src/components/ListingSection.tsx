import { useQuery } from "@tanstack/react-query";
import ListingCard from "./ListingCard";
import { api } from "@/lib/api";
import { useState } from "react";
import { ErrorPopup } from "./ErrorPopup";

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

    const[error, setError] = useState(false);
    const[errormsg, setErrormsg] = useState('');

    const {data, isLoading, isError} = useQuery({
        queryKey: ['featured'],
        queryFn : async () => {
            const res = await api.get('/listings', {params: {limit : 8}});
            return res.data;
        }   
    })

    if (isError){

        setErrormsg('An error occured!')
    }

return(
    <div className="bg-brand-bg flex flex-col gap-2 w-screen">
        {error ? <ErrorPopup message={errormsg} setError={setError}></ErrorPopup> : null}
       <span className=" p-4 text-2xl text-brand-accent font-extrabold w-full border-b-4 border-brand-accent">{title}</span>
            <div className="flex flex-row gap-4 overflow-x-auto p-3 min-w-screen sm:no-scrollbar"> 
                {isLoading?<div className="w-92 h-36 bg-brand-bg"/> : data?.map((listing : Listing) => (
                    <ListingCard key = {listing.id} id = {listing.id}></ListingCard>
                ))}
            </div>
    </div>)
    
    
}