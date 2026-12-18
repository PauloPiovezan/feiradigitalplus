import axios, { isAxiosError } from "axios";
//Custom axios instance
export const api = axios.create({

    baseURL: import.meta.env.VITE_API_URL,
    withCredentials : true

})


export function getApiError(err : unknown){

    if (isAxiosError(err)){
    
        return err.response?.data.err ? err.response.data.err : "Unexpected Error!" 
            
    }else {
        return "Unexpected error!"
    }

}


