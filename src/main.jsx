import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import './index.css'

const router =createBrowserRouter(
[
  {
    path:'/',
    element:<Root></Root>,
    children:[
      {
        path:'/',
        element:<Home></Home>
      },
      {
        path:'/login',
        element:<LogIn></LogIn>
      },
      {
        path:'/register',
        element:<Register></Register>
      }
    ]
    
  }
]
)
import App from './App.jsx'
import Root from './Component/Root/Root.jsx'
import Home from './Component/Home/Home.jsx'
import LogIn from './Component/LogIn/LogIn.jsx'
import Register from './Component/Register/Register.jsx'
import ContextProvider from './Component/Context/ContextProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
       <ContextProvider>
        <RouterProvider router={router} />
       </ContextProvider>
  </StrictMode>,
)
