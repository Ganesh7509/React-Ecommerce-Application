import React from 'react'
import { furnitureData } from '../data/furniture'
const Furniture = () => {
    const firstFiveImages=furnitureData.slice(0,5)
  return (
    <>
    <div className="proTitle">
        <h2>Furniture</h2>
    </div>
     <div>
        <div className="proSection">
            {
                firstFiveImages.map((value)=>{
                    const{id,type,image}=value
                    return(
                        <div className='imgBox' key={id}>
                         <img className='proImage' src={image} alt={type} />
                        </div>
                    )
                })
            }
        </div>
    </div>
    </>
   
  )
}

export default Furniture