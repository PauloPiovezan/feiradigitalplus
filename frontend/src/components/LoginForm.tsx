import { useErrorPopup } from "@/context/GlobalErrorProvider";
import { api } from "@/lib/api";
import { Link, useNavigate } from "@tanstack/react-router"
import { isAxiosError } from "axios";
import { useState } from "react"

interface LoginQuery {

    username : string,
    password : string

}



export function LoginForm(){

    const {setError} = useErrorPopup();

    async function login(loginQuery : LoginQuery){

    try{
    const res = await api.post('/auth/login', loginQuery)
        if (res.status == 200){
            
            navigate({to : '/storefront'})
            
        }
    } catch(err){
        if (isAxiosError(err)){

            setError({hasError: true, errorMessage : err.response?.data.err})
        
        }else {
        setError({hasError: true, errorMessage : "Login error!"})
        }
    }
        
    

    }
    const navigate = useNavigate();
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    return(
        <div className="bg-brand-surface mx-6 lg:mx-144 my-48 flex-1 flex flex-col gap-18 p-8">
            <h3 className="text-center text-3xl text-brand-green">Log In</h3>
            <div className="flex flex-col gap-4">
            <span className="text-left font-bold text-brand-green text-xl">User Name</span>
            <input className="bg-brand-bg" maxLength={100} onChange={(e) => setUsername(e.target.value)} value={username}></input>
            <span className="text-left font-bold text-brand-green text-xl">Password</span>
            <input className="bg-brand-bg" type="password" maxLength={100} onChange={(e) => setPassword(e.target.value)} value={password}></input>
            </div>
            <button className="rounded-3xl bg-brand-muted lg:hover:bg-brand-green text-brand-surface" onClick={() => {login({username : username, password : password})}}>Log in</button>
            <Link to='/signup'>
            <h3 className="text-brand-green line-clamp-1 text-center hover:underline">Don't have an account? sign up!</h3>
            </Link>
        </div>


    )


}