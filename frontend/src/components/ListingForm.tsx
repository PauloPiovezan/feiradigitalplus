

interface Listing{

    title : string,
    description : string,
    price : string,
    picurl : string,
    stock : string,

}


function ensurePrice(rawValue:string) : string{

    const numeric = rawValue.trim().replace(/[^0-9.]/g,'');
    const parts = numeric.split('.');
    const formatted = parts.length > 1 ? `${parts[0] || 0}.${parts[1].slice(0,2)}` : parts[0]
    const capped = formatted.length < 10 ? formatted : formatted.slice(0,10)
    return capped;
}

function ensureNumber(rawValue:string) : string {

    const numeric = rawValue.trim().replace(/[^0-9]/g,'');

    return numeric;

}



export function ListingForm({listing, onChange, submit} : {listing: Listing, onChange : (listing : Listing) => void, submit : (listing : Listing) => void}){
//This function calls the setListing in the parent route to update the preview listing, visible only on desktop
    function handleChange(field : keyof Listing, value:string) {

        onChange({
            ...listing,
            [field] : value 
        });

    }

    return (
    <div className=" lg:w-100 flex flex-col gap-2 bg-brand-surface mx-6 mt-20 p-8 flex-1 lg:mx-40 border-gray-200 border">
        <span className="text-left font-bold text-brand-green text-xl">Title</span>
        <input className="bg-brand-bg" maxLength={100} onChange={(e) => handleChange("title",e.target.value)} value={listing.title}></input>
        <span className="text-left font-bold text-brand-green text-xl">Description</span>
        <textarea className="bg-brand-bg" rows={4} maxLength={500} onChange={(e) => {handleChange("description", e.target.value)}} value={listing.description}></textarea>
        <span className="text-left font-bold text-brand-green text-xl">Price</span>
        <input className="bg-brand-bg" inputMode="decimal" onChange={(e) => handleChange("price" , ensurePrice(e.target.value))} value={listing.price}></input>
        <span className="text-left font-bold text-brand-green text-xl">Stock</span>
        <input className="bg-brand-bg" inputMode="numeric" onChange={(e) => handleChange("stock",ensureNumber(e.target.value))} value={listing.stock}></input>
        <span className="text-left font-bold text-brand-green text-xl">Picture URL</span>
        <input className="bg-brand-bg" inputMode="url" onChange={(e) => handleChange("picurl",e.target.value)} value={listing.picurl}></input>

        <button className="rounded-3xl bg-brand-muted lg:hover:bg-brand-green text-brand-surface" onClick = {() => {submit(listing)}}>Create</button>



    </div>)

}