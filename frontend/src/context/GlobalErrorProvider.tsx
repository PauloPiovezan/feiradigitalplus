import { createContext, useContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";


export interface ErrorInfo{

    hasError : boolean,
    errorMessage : string,

}

interface ErrorContextType {

    errorInfo : ErrorInfo,
    setError : Dispatch<SetStateAction<ErrorInfo>>,


}

export const ErrorContext = createContext<ErrorContextType | null>(null);


export function ErrorProvider ({children} : {children : ReactNode}){

    const [errorInfo, setError] = useState<ErrorInfo>({hasError : false, errorMessage: "An Unknown Error Occured!"})

    return(
        <ErrorContext.Provider value={{errorInfo : errorInfo, setError : setError}}>
            {children}
        </ErrorContext.Provider>

    )

}


export function useErrorPopup() : ErrorContextType{

    const context = useContext(ErrorContext);

    if(!context){
        throw new Error("UseErrorPopup must be inside ErrorProvider")
    }
    else{
        return context;
    }

}