


export function OkPopup({ ok, cancel} : {ok : () => void, cancel : () => void}){

    return (
        <div className="absolute bg-black/30 min-h-screen min-w-screen p-8 lg:px-160 pt-80 ">
        <div className="bg-brand-surface border border-gray-200 rounded-3xl gap-2 p-10 flex flex-col justify-center items-center">
            <h1 className="text-brand-muted font-bold">Are you sure?</h1>
            <div className="flex flex-row gap-10">
                    <button className="shrink-0 text-[24px] p-2 font-bold text-brand-surface bg-brand-muted rounded-3xl hover:bg-brand-green w-24" onClick={ok}>OK</button>
                    <button className="shrink-0 text-[24px] p-2 font-bold text-brand-surface bg-brand-muted rounded-3xl hover:bg-brand-green w-24" onClick={cancel}>Cancel</button>    
            </div>

        </div>
        </div>
    )

}