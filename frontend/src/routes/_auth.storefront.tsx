import { createFileRoute, Link} from "@tanstack/react-router";
import ListingSection from "@/components/ListingSection";
import { CategoryButton } from "@/components/CategoryButton";
import { Plus } from 'lucide-react'
import { useState } from "react";

export const Route = createFileRoute('/_auth/storefront')({component : routeComponent})

    

    function routeComponent(){
        const [category, setCategory] = useState('all');
        return(

            <div className="flex flex-col bg-brand-bg w-screen min-h-screen">
                <div className="w-full h-12 bg-brand-green text-3xl text-brand-surface font-extrabold text-center"> FEIRA DIGITAL+ </div>
                <div className="flex flex-row bg-brand-bg overflow-x-auto no-scrollbar p-4 gap-1 lg:items-center lg:justify-center">

                    <CategoryButton text="Food" onClick={() => {setCategory("food")}}/>
                    <CategoryButton text="Gifts" onClick={() => {setCategory("gifts")}}/>
                    <CategoryButton text="Plants" onClick={() => {setCategory("plants")}}/>
                    <CategoryButton text="Crafts" onClick={() => {setCategory("crafts")}}/>
                    <CategoryButton text="Clothing" onClick={() => {setCategory("clothing")}}/>
                    <CategoryButton text="Others" onClick={() => {setCategory("others")}}/>
                    <CategoryButton text="All" onClick={() => {setCategory("all")}}/>

                </div>
                <ListingSection category={category} title="Great Deals" sortBy="deals"/>
                <ListingSection category={category} title="New" sortBy="new"/>
            <Link to = '/newlisting'>
            <button className="bg-brand-green fixed text-brand-surface bottom-2 rounded-full w-14 h-14 text-4xl inset-x-0 left-1/2 -translate-x-1/2 leading-none flex items-center justify-center">
            
            <Plus size={28} strokeWidth={2.5}></Plus>
            </button>
            </Link>
            </div>

        )


    }