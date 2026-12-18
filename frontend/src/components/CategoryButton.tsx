


export function CategoryButton({text, onClick} : {text : string, onClick : () => void}){


   return <button className="bg-brand-muted hover:bg-brand-green text-brand-surface w-28 h-14 p-2 rounded-3xl font-bold shrink-0" onClick={onClick}>{text}</button>

}