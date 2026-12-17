import { api } from '@/lib/api'
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth')({
  component: RouteComponent,
  beforeLoad : async () =>{

    try {

      await api.get('/auth/verify',{withCredentials:true})
      
    }
    catch(err){

      throw redirect ({to : '/login'})

    }

  }
})

function RouteComponent() {
  return (

    <Outlet>

    </Outlet>

)
}
