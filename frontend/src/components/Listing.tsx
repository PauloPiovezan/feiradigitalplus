import { api } from "@/lib/api"
import { useQuery } from "@tanstack/react-query"
import { useState } from "react"
import { OkPopup } from "./OkPopup";
import { Link, useNavigate } from "@tanstack/react-router";
import { useErrorPopup } from "@/context/GlobalErrorProvider";


export function Listing({id, userId} : {id : string, userId : string}){

    const navigate = useNavigate();

    const {setError} = useErrorPopup();

    const [deletePopup, setDeletePopup] = useState(false);

    async function deleteListing(){

        const res = await api.delete(`/api/listings/${id}`)

        if (res.status == 204){
        
            navigate({to : '/storefront'})

        }
        else {
            setDeletePopup(false);
            setError({errorMessage : "Error Deleting Listing!", hasError : true})

        }
    }

    async function getListing(){

        const res = await api.get(`/api/listings/${id}`)

        return res.data
    }

    const {isError, isLoading, data} = useQuery({
        queryKey : ['listing'],
        queryFn : getListing
    })
    const isOwner = userId === data?.userId;

    return(
    isLoading || isError ? <div className="flex flex-col items-center lg:flex-row flex-1">
        <div className="overflow-hidden lg:rounded-l-3xl h-1/3 lg:h-full lg:w-1/2 rounded-t-3xl lg:rounded-tr-none bg-gray-500 animate-pulse">

        </div>
        <div className="p-6 flex flex-1 flex-col gap-4 rounded-b-3xl lg:rounded-r-3xl lg:rounded-bl-none lg:h-full lg:w-1/2 w-full bg-brand-surface">
            <div className="text-bold text-brand-green text-left text-5xl w-2/3 h-12 bg-gray-500 animate-pulse"></div>
            <div className="text-brand-muted text-left text-3xl line-clamp-9 w-4/5 h-48 bg-gray-500 animate-pulse"></div>
            <button className="shrink-0 text-[24px] p-2 font-bold text-brand-surface bg-brand-muted rounded-3xl hover:bg-brand-green lg:mt-54">Purchase</button>
        </div>
    </div> :
    <div className="flex flex-col items-center lg:flex-row flex-1">
        {deletePopup && <OkPopup ok = {deleteListing} cancel={()=>{setDeletePopup(false)}}></OkPopup> }
        <div className="overflow-hidden lg:rounded-l-3xl h-1/3 lg:h-full lg:w-1/2 rounded-t-3xl lg:rounded-tr-none">
            <img className=" w-full h-full object-cover" src = {data?.picurl}></img>
        </div>
        <div className="p-6 flex flex-1 flex-col gap-4 rounded-b-3xl lg:rounded-r-3xl lg:rounded-bl-none lg:h-full lg:w-1/2 w-full bg-brand-surface">
            <h3 className="text-bold text-brand-green text-left text-5xl">{data?.title}</h3>
            <p className="text-brand-muted text-left text-3xl line-clamp-9">{data?.description}</p>
            {!isOwner && <button className="shrink-0 text-[24px] p-2 font-bold text-brand-surface bg-brand-muted rounded-3xl hover:bg-brand-green lg:mt-54">Purchase</button>}
            {isOwner &&
            
            <Link to={`/editlisting/${id}`} className=" text-center shrink-0 text-[24px] p-2 font-bold text-brand-surface bg-brand-muted rounded-3xl hover:bg-brand-green lg:mt-4">Edit</Link>
            }
            {isOwner && <button className="shrink-0 text-[24px] p-2 font-bold text-brand-surface bg-red-500 rounded-3xl hover:bg-red-700 lg:mt-4" onClick={()=>{setDeletePopup(true)}}>Delete</button>}
        </div>
    </div>)



}