import { useQuery } from "@tanstack/react-query";
import ListingCard from "./ListingCard";
import { api } from "@/lib/api";
import type { Listing } from "@/types/types";
import { useErrorPopup } from "@/context/GlobalErrorProvider";
import { useEffect } from "react";
import { isAxiosError } from "axios";


export default function ListingSection({title} : {title : string}){
//Custom Error Popup Hook Call
   const {setError} = useErrorPopup();

    const {data, isLoading, isError, error} = useQuery({
        queryKey: ['section', title],
        queryFn : async () => {
            const res = await api.get('/api/listings', {params: {limit : 8}});
            return res.data;
        }   
    })

    useEffect(() => {
        if (isError){
            setError({hasError : true, errorMessage : isAxiosError(error) ? error.response?.data?.err : "Could not Connect to Server!"})
        }
    },[isError])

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