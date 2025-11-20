import React, { useEffect, useState } from 'react'

const Clock = () => {
    const[time,settime]=useState(new Date().toLocaleTimeString())
    useEffect(()=>{
        const timeinterval=setInterval(()=>{
            settime(new Date().toLocaleTimeString())
        },1000)

        return ()=>{
            clearInterval(timeinterval)
        }
    },[])
  return (
     <div className="text-xl font-semibold text-gray-700 bg-gray-100 px-4 py-2 rounded-md w-fit mx-auto shadow">
    {time}
  </div>
  )
}

export default Clock

