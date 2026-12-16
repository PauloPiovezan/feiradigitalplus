import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createRouter, RouterProvider } from '@tanstack/react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { routeTree } from './routeTree.gen'
import { ErrorProvider } from './context/GlobalErrorProvider'

const queryClient = new QueryClient();
const router = createRouter({routeTree, context : {queryClient}});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorProvider>
      <QueryClientProvider client={queryClient}> 
        <RouterProvider router={router}></RouterProvider>
      </QueryClientProvider>
    </ErrorProvider>
  </StrictMode>,
)
