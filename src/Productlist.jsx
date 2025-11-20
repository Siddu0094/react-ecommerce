import React, { useEffect, useState } from 'react'
import Product from './Product'
import Clock from './Clock'

const Productlist = () => {

    const [products,setproducts]=useState([])
    
    const[currentpage,setcurrentpage]=useState(0)
  let page_size=10;
    
   
    const fetchproducts=async()=>{
      
    const res=await  fetch("https://dummyjson.com/products?limit=100")
    const data=await res.json()
    console.log(data)
    setproducts(data.products)
    }

    useEffect(()=>{
     fetchproducts()
    },[])
    let totalproducts=products.length
     let noofpages=Math.ceil(totalproducts/page_size)
     let start=currentpage*page_size
     let end=start +10
    const handlecurrentpage=(num)=>{
        setcurrentpage(num)

    }
   

  return (
  <>
         <div>
            <Clock/>
         </div>
         {/* pagination */}
         
        <div className="flex items-center justify-center mt-6 space-x-2">
  <button
    onClick={() => {
      if (currentpage > 0) setcurrentpage(prev => prev - 1);
    }}
    className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
  >
    ◀
  </button>

  {[...Array(noofpages).keys()].map(num => (
    <span
      key={num}
      onClick={() => handlecurrentpage(num)}
      className={`px-3 py-1 rounded cursor-pointer border ${
        currentpage === num
          ? "bg-yellow-400 border-yellow-600 font-bold"
          : "bg-white border-gray-300 hover:bg-gray-200"
      }`}
    >
      {num + 1}
    </span>
  ))}

  <button
    onClick={() => {
      if (currentpage < noofpages - 1) setcurrentpage(prev => prev + 1);
    }}
    className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
  >
    ▶
  </button>
</div>


 <div className='grid 
  grid-cols-1 
  sm:grid-cols-2 
  md:grid-cols-3 
  lg:grid-cols-4 
  gap-6 
  max-w-6xl mx-auto mt-6 px-4"'>
     
   
     {products.slice(start,end).map((product)=>{
        return (


           <div key={product.id}>
            { <Product product={product}/>}
           </div>
        )
    })}
  
 </div>
  </>
  )
}

export default Productlist

