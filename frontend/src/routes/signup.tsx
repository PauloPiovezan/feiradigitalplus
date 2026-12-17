import { SignupForm } from '@/components/SignupForm'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/signup')({
  component: RouteComponent,
})

function RouteComponent() {
  return(
    <div className="flex flex-col w-screen min-h-screen">
            <div className="w-full h-12 bg-brand-green text-3xl text-brand-surface font-extrabold text-center"> FEIRA DIGITAL+ </div>
            <div className='flex flex-1 bg-brand-bg'>
                <SignupForm></SignupForm>
            </div>
                        
      </div>
  )
}
