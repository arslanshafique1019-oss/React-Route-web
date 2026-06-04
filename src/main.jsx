import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {RouterProvider , createBrowserRouter} from 'react-router-dom'
import Layout from './Layout'
import Home from './Components/Home/Home'
import Company from './Components/Company/Company'
import Showroom from './Components/Showroom/Showroom'
import Contact from './Components/Contact/Contact'

const router = createBrowserRouter([
  {
    path:'/',
    element: <Layout/>,
    children:[
      {
        path:'/',
        element:<Home/>
      },
      {
        path:'/company',
        element:<Company/>
      },
      {
        path:'/showroom',
        element:<Showroom/>
      },
      {
        path:'/contact',
        element:<Contact/>
      }
    ]

  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router = {router}/>
  </StrictMode>,
)
