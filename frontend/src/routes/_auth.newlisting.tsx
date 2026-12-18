import ListingCardPreview from '@/components/ListingCardPreview'
import { ListingForm } from '@/components/ListingForm'
import { useErrorPopup } from '@/context/GlobalErrorProvider'
import { api, getApiError } from '@/lib/api'
import type { newListing } from '@/types/types'
import { useQueryClient } from '@tanstack/react-query'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'


export const Route = createFileRoute('/_auth/newlisting')({
  component: RouteComponent,
})

function RouteComponent() {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const [listing, setListing] = useState({ title: 'title', description : 'description', price : '0', stock : '0', picurl : 'https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png', category : "other"})
    const {setError} = useErrorPopup();
    async function submit(listing : newListing){
        
        try {
        
        const res = await api.post('/api/listings',{...listing, stock : listing.stock !== '' ? parseInt(listing.stock) : 0 });
        if (res.status == 201){
            queryClient.invalidateQueries({queryKey : ['section']})
            navigate({to:'/storefront'})

        }
        }
        catch(err){
            
            setError({hasError : true, errorMessage : getApiError(err)})

        }
    }

  return (
       

    <div className="flex flex-col bg-brand-bg w-screen min-h-screen gap-12">
    <div className="w-full h-12 bg-brand-green text-3xl text-brand-surface font-extrabold text-center"> FEIRA DIGITAL+ </div>
        <div className='flex flex-row gap-20 items-center'>
            
            <ListingForm listing={listing} onChange={setListing} submit={submit} confirm='Create'></ListingForm>
            <div className='hidden lg:block'>
            <div className='mr-80 flex flex-col gap-4'>
            <span className='font-bold text-brand-green text-2xl'>Preview</span>
            <ListingCardPreview listing={listing}></ListingCardPreview>
            </div>
            </div>
        </div>
    </div>
  )
}
