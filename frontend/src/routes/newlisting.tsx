import { ErrorPopup } from '@/components/ErrorPopup'
import ListingCardPreview from '@/components/ListingCardPreview'
import { ListingForm } from '@/components/ListingForm'
import { api } from '@/lib/api'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import axios from 'axios'
import { useState } from 'react'

interface Listing{

    title : string,
    description : string,
    price : string,
    picurl : string,
    stock : string,

}

export const Route = createFileRoute('/newlisting')({
  component: RouteComponent,
})

function RouteComponent() {
    const navigate = useNavigate();
    const [error, setError] = useState(false)
    const [errormsg,setErrormsg] = useState('Error Message')
    const [listing, setListing] = useState({ title: 'title', description : 'description', price : '0', stock : '0', picurl : 'https://developers.elementor.com/docs/assets/img/elementor-placeholder-image.png'})

    async function submit(listing : Listing){
        
        try {
        
        const res = await api.post('/listings',{...listing, stock : listing.stock !== '' ? 0 : parseInt(listing.stock)});
        if (res.status == 201){

            await navigate({to:'/storefront'})

        }
        }
        catch(err){
            setError(true);
            if (axios.isAxiosError(err)){
            
            if (err.status == 404){
                
                setErrormsg("Lost connection to server");
                
            }
            else {
            setErrormsg(err.response?.data?.err || "Lost connection to server") 
                }
            }
            else{
                setErrormsg("An error occurred!")
            }
        }
    }

  return (
       

    <div className="flex flex-col bg-brand-bg w-screen min-h-screen gap-12">
    {error? <ErrorPopup message={errormsg} setError={setError}></ErrorPopup> : null}
    <div className="w-full h-12 bg-brand-green text-3xl text-brand-surface font-extrabold text-center"> FEIRA DIGITAL+ </div>
        <div className='flex flex-row gap-20 items-center'>
            
            <ListingForm listing={listing} onChange={setListing} submit={submit}></ListingForm>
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
