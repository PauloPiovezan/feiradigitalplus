import type { Dispatch, SetStateAction } from "react"
import type {ErrorInfo} from '@/context/GlobalErrorProvider'


export function ErrorPopup({message, setError} : {message : string , setError : Dispatch<SetStateAction<ErrorInfo>>}){

    return (
        <div className="absolute bg-black/30 min-h-screen min-w-screen p-8 lg:px-160 pt-80 ">
        <div className="bg-brand-surface border-4 border-red-700 rounded-3xl gap-2 p-10 flex flex-col justify-center items-center">
            <h1 className="text-red-700 font-bold">ERROR!</h1>
            <h3 className="text-center">{message}</h3>
            <button className="text-white p-4 bg-red-700 rounded-3xl w-40" onClick={() => {setError({hasError : false, errorMessage : "An Unknown Error Occured!"})}}>OK</button>

        </div>
        </div>
    )

}