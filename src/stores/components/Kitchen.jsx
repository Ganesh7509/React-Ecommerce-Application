import React from 'react'
import { kitchenData } from '../data/kitchen'
const Kitchen = () => {
    const firstFiveImages=kitchenData.slice(0,5)
  return (
    <>
    <div className="proTitle">
        <h2>Kitchen Items</h2>
    </div>
        <div>
        <div className="proSection">
            {
                firstFiveImages.map((value)=>{
                    const{id,product,image}=value
                    return(
                        <div className='imgBox' key={id}>
                         <img className='proImage' src={image} alt={product} />
                        </div>
                    )
                })
            }
        </div>
    </div>
    </>

  )
}

export default Kitchen