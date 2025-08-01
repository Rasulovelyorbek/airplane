import React from 'react'
import "./Charters.css"

const Card3 = ({image, title}) => {
  return (
   <div className='col-lg-3 col-sm-6 col-12' >
     <div className='plans d-flex flex-column'>
       <img className='img-fluid' src={image} alt="" />
       <p>{title}</p>
     </div>
   </div>
  )
}

export default Card3
