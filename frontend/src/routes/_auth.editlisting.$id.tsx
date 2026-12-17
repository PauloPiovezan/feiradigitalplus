import ListingCardPreview from '@/components/ListingCardPreview';
import { ListingForm } from '@/components/ListingForm';
import { useErrorPopup } from '@/context/GlobalErrorProvider';
import { api } from '@/lib/api';
import type { Listing, newListing } from '@/types/types';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import axios from 'axios';
import { useState, type Dispatch, type SetStateAction } from 'react';

export const Route = createFileRoute('/_auth/editlisting/$id')({
  component: RouteComponent,
})

function EditListingContent({initialListing,submit} : {initialListing : newListing, submit : (listing : newListing) => Promise<void>}){
    
    const [listing, setListing] = useState(initialListing);

return (
    <div className='flex flex-row gap-20 items-center'>
            <ListingForm listing={listing} onChange={setListing} submit={submit} confirm='Confirm'></ListingForm>
            <div className='hidden lg:block'>
            <div className='mr-80 flex flex-col gap-4'>
            <span className='font-bold text-brand-green text-2xl'>Preview</span>
            <ListingCardPreview listing={listing}></ListingCardPreview>
            </div>
            </div>
        </div>)

}


function RouteComponent() {
    
    const {id} = Route.useParams()
    const queryClient = useQueryClient()


    async function getListing(){
    
            const res = await api.get(`/api/listings/${id}`)
            console.log("data" + res.data.title)
            return res.data
        }
    
        const {isError, isLoading, data} = useQuery({
            queryKey : ['listing', id],
            queryFn : getListing
        })
    
    const navigate = useNavigate();
    const {setError} = useErrorPopup();
    async function submit(listing : newListing){
        
        try {
        
        const res = await api.put(`/api/listings/${id}`,{...listing, stock : listing.stock !== '' ? parseInt(listing.stock) : 0 });
        if (res.status == 204){
            queryClient.invalidateQueries({queryKey : ['listing', id]});
            queryClient.invalidateQueries({queryKey : ['listing']});
            navigate({to:'/storefront'})

        }
        }
        catch(err){
            if (axios.isAxiosError(err)){
            
            if (err.status == 404){
                
                setError({hasError: true, errorMessage :"Lost connection to server"});
                
            }
            else {
            setError({hasError: true, errorMessage : err.response?.data?.err || "Lost connection to server"}); 
                }
            }
            else{
                setError({hasError: true, errorMessage :"An Error Occured!"});
            }
        }
    }

  return (
       

    <div className="flex flex-col bg-brand-bg w-screen min-h-screen gap-12">
    <div className="w-full h-12 bg-brand-green text-3xl text-brand-surface font-extrabold text-center"> FEIRA DIGITAL+ </div>
    {!isLoading && !isError && <EditListingContent initialListing={data} submit={submit}></EditListingContent>}
    </div>
  )
}
