import React from 'react'
import "./BredCrums.css"
import arrow_icon from "../../assets/arrow_icon.png"

function Bredcrums({ product }) {
  return (
    <div className='bredcrums '>
      home <img src={arrow_icon} alt="" height="15px" /> 
      shop <img src={arrow_icon} alt="" height="15px" /> 
      {product?.category} <img src={arrow_icon} alt="" height="15px" /> 
      {product?.name}
    </div>
  )
}

export default Bredcrums
