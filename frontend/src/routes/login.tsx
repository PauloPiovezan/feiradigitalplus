import { LoginForm } from '@/components/LoginForm'
import { api } from '@/lib/api'
import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/login')({
  component: RouteComponent,
  beforeLoad : async () =>{
      let auth = false;
      try {
  
        await api.get('/auth/verify',{withCredentials:true})
        auth = true
        
      }
      catch(err){
  
        
  
      }
      if(auth){
        throw redirect({to : '/storefront'})
      }
  
    }
})

function RouteComponent() {
  return ( 
   <div className="flex flex-col w-screen min-h-screen">
        <div className="w-full h-12 bg-brand-green text-3xl text-brand-surface font-extrabold text-center"> FEIRA DIGITAL+ </div>
        <div className='flex flex-1 bg-brand-bg'>
            <LoginForm></LoginForm>
        </div>
                    
  </div>
  )
}
