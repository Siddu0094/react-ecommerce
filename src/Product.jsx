import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { additem, removeitem } from './redux/Slice'

const Product = ({product}) => {

    const dispatch=useDispatch()
 const[clicked,setclicked]=useState(false)
    
  return (
   <div className="bg-white shadow-md rounded-md p-4 hover:shadow-lg transition-all duration-200 w-full max-w-sm">
  <img
    src={product.thumbnail}
    alt=""
    className="w-full h-48 object-cover rounded-md"
  />

  <p className="font-bold mt-2">{product.title}</p>
  <p className="text-gray-600">Category: {product.category}</p>
  <p className="font-semibold text-lg mt-1">₹ {product.price}</p>

  <button
    onClick={() => {
      if (!clicked) dispatch(additem(product));
      else dispatch(removeitem(product));
      setclicked(!clicked);
    }}
    className={`w-full mt-3 font-semibold text-white py-2 rounded-md ${
      clicked ? "bg-red-600" : "bg-green-600"
    }`}
  >
    {clicked ? "Remove From Cart" : "Add To Cart"}
  </button>
</div>

  )
}

export default Product
