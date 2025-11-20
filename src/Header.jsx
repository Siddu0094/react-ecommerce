import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
const Header = () => {
    const selector=useSelector((store)=>store.cart.value)
    console.log(selector)
  return (
  <div className="fixed top-0 left-0 w-full bg-emerald-600 text-white shadow-lg z-50">
  <nav className="w-full p-4 text-xl">
    <div className="flex items-center justify-between max-w-6xl mx-auto">
      <div className="font-bold text-2xl">MyStore</div>

      <ul className="flex items-center space-x-6">
        <Link to={'/'}>
          <li className="hover:text-gray-200">Home</li>
        </Link>

        <Link to={'/cart'}>
          <li className="hover:text-gray-200 flex items-center">
            Cart 
            <sup className="ml-1 text-black font-bold bg-yellow-300 px-2 rounded">
              {selector.length}
            </sup>
          </li>
        </Link>
      </ul>
    </div>
  </nav>
</div>

  )
}

export default Header
