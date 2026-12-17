import { createFileRoute, redirect } from '@tanstack/react-router'

//blank route redirects automatically to store front

export const Route = createFileRoute('/_auth/')({
  beforeLoad: () => {
    throw redirect({ to : '/storefront'})

  }
})


