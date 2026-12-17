import { Listing } from '@/components/Listing'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/listing/$id')({
  component: RouteComponent,
})

function RouteComponent() {
    const {id} = Route.useParams();
    const {userId}= Route.useRouteContext()

  return (
    <div className="flex flex-col w-full min-h-screen overflow-hidden">
        <div className="w-full h-12 bg-brand-green text-3xl text-brand-surface font-extrabold text-center"> FEIRA DIGITAL+ </div>
        <div className='flex flex-1 bg-brand-bg p-6 lg:p-6'>
            <Listing id = {id} userId={userId}></Listing>
        </div>
    </div>  


  )
}
