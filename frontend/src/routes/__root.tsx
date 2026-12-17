import * as React from 'react'
import { Outlet, createRootRouteWithContext} from '@tanstack/react-router'
import type { QueryClient } from '@tanstack/react-query'
import { useErrorPopup } from '@/context/GlobalErrorProvider'
import { ErrorPopup } from '@/components/ErrorPopup'


interface routerContext {

    queryClient : QueryClient

}

export const Route = createRootRouteWithContext <routerContext>()({
  component: RootComponent,
})

function RootComponent() {


  const {errorInfo, setError} = useErrorPopup()
  return (
    <React.Fragment>
      {errorInfo.hasError? <ErrorPopup message={errorInfo.errorMessage} setError={setError}/> : null}
      <Outlet />
    </React.Fragment>
  )
}
