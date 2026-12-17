import { api } from '@/lib/api'
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth')({
  component: RouteComponent,
  beforeLoad : async () =>{

    try {

      const res = await api.get('/auth/verify',{withCredentials:true})
      const {userId, username} = res.data
      return {userId, username}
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
