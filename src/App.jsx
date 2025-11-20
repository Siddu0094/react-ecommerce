import React from 'react'
import Header from './Header'
import Productlist from './Productlist'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Applayout from './Applayout'
import Cart from './Cart'

const App = () => {

  const router=createBrowserRouter([
    {
      path:"/",
      element:<Applayout/>,
      children:[
        {
          path:"/",
          element:<Productlist/>
        },
        {
          path:'/cart',
          element:<Cart/>
        }
      ]
    }
  ])
  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App
