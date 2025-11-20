import React from 'react'
import Header from './Header'
import { Outlet } from 'react-router-dom'

const Applayout = () => {
  return (
    <div>
      <Header/>
    <div className='p-20'>
          <Outlet/>
    </div>
    </div>
  )
}

export default Applayout
