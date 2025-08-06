import React, { useEffect, useState } from 'react'
const CurrDate = () => {
  const [DateTime, setDateTime] = useState("")
useEffect(()=>{
  const interval=setInterval(()=>{
    const now=new Date()
    const formatDate=now.toLocaleDateString()
    const formattedTime=now.toLocaleTimeString()
    setDateTime(`${formatDate} - ${formattedTime}`)

    return ()=> clearInterval(interval)
  },1000)
},[])
 
  return (
    <>
    <h2>{DateTime}</h2>
    </>
  )
}

export default CurrDate